const MAX_BODY_BYTES = 4096;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const BUSINESS_TYPES = {
  bakery_grocery: 'Almacén o panadería',
  services: 'Servicios u oficios',
  retail: 'Tienda o comercio',
  professional: 'Diseño o profesional',
  other: 'Otro negocio',
};

const PRIMARY_INTERESTS = {
  dte: 'Boletas y facturas',
  voice: 'Habla con Pimi (voz)',
  purchase_orders: 'Órdenes de compra con logo',
  sales_inventory: 'Ventas y productos',
};

function parseAllowedOrigins(rawOrigins) {
  return String(rawOrigins || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildSecurityHeaders(allowedOrigin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };

  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }

  return headers;
}

function jsonResponse(payload, status, allowedOrigin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: buildSecurityHeaders(allowedOrigin),
  });
}

function validatePayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'invalid_payload' };
  }

  const website = typeof body.website === 'string' ? body.website.trim() : '';
  if (website.length > 0) {
    return { honeypot: true };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (name.length < 2 || name.length > 120) {
    return { error: 'invalid_name' };
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { error: 'invalid_email' };
  }

  const businessType = typeof body.businessType === 'string' ? body.businessType.trim() : '';
  if (businessType && !Object.prototype.hasOwnProperty.call(BUSINESS_TYPES, businessType)) {
    return { error: 'invalid_business_type' };
  }

  const primaryInterest =
    typeof body.primaryInterest === 'string' ? body.primaryInterest.trim() : '';
  if (
    primaryInterest &&
    !Object.prototype.hasOwnProperty.call(PRIMARY_INTERESTS, primaryInterest)
  ) {
    return { error: 'invalid_primary_interest' };
  }

  if (body.consent !== true) {
    return { error: 'consent_required' };
  }

  const lang = body.lang === 'en' ? 'en' : 'es';
  const turnstileToken =
    typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
  if (!turnstileToken) {
    return { error: 'verification_required' };
  }

  return {
    data: {
      name,
      email,
      businessType,
      primaryInterest,
      lang,
      turnstileToken,
    },
  };
}

async function verifyTurnstile(token, remoteIp, secretKey, fetchImpl) {
  const form = new URLSearchParams();
  form.set('secret', secretKey);
  form.set('response', token);
  if (remoteIp) {
    form.set('remoteip', remoteIp);
  }

  const response = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });

  if (!response.ok) {
    return false;
  }

  const outcome = await response.json();
  return outcome?.success === true;
}

async function subscribeToBrevo(contact, env, fetchImpl) {
  const listId = Number(env.BREVO_LIST_ID);
  if (!Number.isInteger(listId) || listId <= 0 || !env.BREVO_API_KEY) {
    return { ok: false, status: 500, error: 'server_not_configured' };
  }

  const attributes = {
    NOMBRE: contact.name,
    ORIGEN: 'pymio.cl-waitlist',
    IDIOMA: contact.lang,
    CONSENTIMIENTO_FECHA: new Date().toISOString().slice(0, 10),
  };

  if (contact.businessType) {
    attributes.RUBRO = BUSINESS_TYPES[contact.businessType];
  }
  if (contact.primaryInterest) {
    attributes.INTERES = PRIMARY_INTERESTS[contact.primaryInterest];
  }

  const doiTemplateId = Number(env.BREVO_DOI_TEMPLATE_ID);
  const doiRedirectUrl = typeof env.BREVO_REDIRECT_URL === 'string' ? env.BREVO_REDIRECT_URL.trim() : '';
  const useDoubleOptIn = Number.isInteger(doiTemplateId) && doiTemplateId > 0 && doiRedirectUrl.length > 0;

  const url = useDoubleOptIn
    ? 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation'
    : 'https://api.brevo.com/v3/contacts';

  const payload = useDoubleOptIn
    ? {
        email: contact.email,
        attributes,
        includeListIds: [listId],
        templateId: doiTemplateId,
        redirectionUrl: doiRedirectUrl,
      }
    : {
        email: contact.email,
        attributes,
        listIds: [listId],
        updateEnabled: true,
      };

  const response = await fetchImpl(url, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': env.BREVO_API_KEY,
    },
    body: JSON.stringify(payload),
  });

  if (response.ok) {
    return {
      ok: true,
      status: useDoubleOptIn ? 'pending_confirmation' : 'subscribed',
    };
  }

  if (response.status === 400) {
    let errorBody = null;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = null;
    }

    if (errorBody?.code === 'duplicate_parameter') {
      return {
        ok: true,
        status: useDoubleOptIn ? 'pending_confirmation' : 'subscribed',
      };
    }
  }

  return { ok: false, status: 502, error: 'upstream_error' };
}

export async function handleWaitlistRequest(request, env = {}, fetchImpl = fetch) {
  const url = new URL(request.url);
  if (url.pathname !== '/' && url.pathname !== '/waitlist') {
    return jsonResponse({ ok: false, error: 'not_found' }, 404, '');
  }

  const origin = request.headers.get('Origin') || '';
  const allowedOrigins = parseAllowedOrigins(env.ALLOWED_ORIGINS);
  const isOriginAllowed = Boolean(origin) && allowedOrigins.includes(origin);

  if (!isOriginAllowed) {
    return jsonResponse({ ok: false, error: 'forbidden_origin' }, 403, '');
  }

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: buildSecurityHeaders(origin),
    });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, origin);
  }

  const contentLength = Number(request.headers.get('Content-Length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413, origin);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413, origin);
  }

  let parsedBody;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400, origin);
  }

  const validation = validatePayload(parsedBody);
  if (validation.honeypot) {
    return jsonResponse({ ok: true, status: 'pending_confirmation' }, 200, origin);
  }

  if (validation.error) {
    return jsonResponse({ ok: false, error: validation.error }, 400, origin);
  }

  if (!env.TURNSTILE_SECRET_KEY) {
    return jsonResponse({ ok: false, error: 'server_not_configured' }, 500, origin);
  }

  const remoteIp = request.headers.get('CF-Connecting-IP') || '';
  const turnstileOk = await verifyTurnstile(
    validation.data.turnstileToken,
    remoteIp,
    env.TURNSTILE_SECRET_KEY,
    fetchImpl
  );

  if (!turnstileOk) {
    return jsonResponse({ ok: false, error: 'verification_failed' }, 400, origin);
  }

  const result = await subscribeToBrevo(validation.data, env, fetchImpl);
  if (!result.ok) {
    return jsonResponse({ ok: false, error: result.error }, result.status, origin);
  }

  return jsonResponse({ ok: true, status: result.status }, 200, origin);
}

const worker = {
  async fetch(request, env) {
    return handleWaitlistRequest(request, env, fetch);
  },
};

export default worker;
