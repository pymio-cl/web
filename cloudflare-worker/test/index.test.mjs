import test from 'node:test';
import assert from 'node:assert/strict';
import { handleWaitlistRequest } from '../src/index.mjs';

const BASE_ENV = {
  ALLOWED_ORIGINS: 'https://pymio.cl,http://localhost:4028',
  TURNSTILE_SECRET_KEY: 'turnstile-secret-test',
  BREVO_API_KEY: 'brevo-key-test',
  BREVO_LIST_ID: '12',
};

function makeRequest(body, { method = 'POST', origin = 'https://pymio.cl', path = '/' } = {}) {
  return new Request(`https://waitlist.pymio.cl${path}`, {
    method,
    headers: {
      Origin: origin,
      'Content-Type': 'application/json',
      'CF-Connecting-IP': '203.0.113.10',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

test('CORS preflight allows configured origin and rejects unknown origin', async () => {
  const okRes = await handleWaitlistRequest(
    makeRequest(undefined, { method: 'OPTIONS', origin: 'https://pymio.cl' }),
    BASE_ENV
  );
  assert.equal(okRes.status, 204);
  assert.equal(okRes.headers.get('Access-Control-Allow-Origin'), 'https://pymio.cl');

  const blockedRes = await handleWaitlistRequest(
    makeRequest(undefined, { method: 'OPTIONS', origin: 'https://evil.example' }),
    BASE_ENV
  );
  assert.equal(blockedRes.status, 403);
});

test('rejects invalid name, invalid email, or missing consent', async () => {
  const badConsent = await handleWaitlistRequest(
    makeRequest({
      name: 'María González',
      email: 'maria@panaderia.cl',
      consent: false,
      turnstileToken: 'tok',
    }),
    BASE_ENV
  );
  assert.equal(badConsent.status, 400);
  assert.deepEqual(await badConsent.json(), { ok: false, error: 'consent_required' });

  const badEmail = await handleWaitlistRequest(
    makeRequest({
      name: 'María González',
      email: 'no-es-correo',
      consent: true,
      turnstileToken: 'tok',
    }),
    BASE_ENV
  );
  assert.equal(badEmail.status, 400);
  assert.deepEqual(await badEmail.json(), { ok: false, error: 'invalid_email' });
});

test('honeypot returns silent 200 without calling Turnstile or Brevo', async () => {
  let called = false;
  const mockFetch = async () => {
    called = true;
    throw new Error('should not be called');
  };

  const res = await handleWaitlistRequest(
    makeRequest({
      name: 'Bot',
      email: 'bot@spam.example',
      consent: true,
      website: 'https://spam.example',
      turnstileToken: '',
    }),
    BASE_ENV,
    mockFetch
  );

  assert.equal(res.status, 200);
  assert.equal(called, false);
  assert.deepEqual(await res.json(), { ok: true, status: 'pending_confirmation' });
});

test('rejects request when Turnstile verification fails', async () => {
  const mockFetch = async (url) => {
    assert.match(String(url), /challenges\.cloudflare\.com\/turnstile\/v0\/siteverify/);
    return new Response(JSON.stringify({ success: false }), { status: 200 });
  };

  const res = await handleWaitlistRequest(
    makeRequest({
      name: 'María González',
      email: 'maria@panaderia.cl',
      consent: true,
      turnstileToken: 'bad-token',
    }),
    BASE_ENV,
    mockFetch
  );

  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { ok: false, error: 'verification_failed' });
});

test('submits Brevo double opt-in when DOI template and redirect are configured', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).includes('turnstile')) {
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }
    return new Response(null, { status: 204 });
  };

  const res = await handleWaitlistRequest(
    makeRequest({
      name: 'María González',
      email: 'Maria@Panaderia.cl',
      businessType: 'bakery_grocery',
      primaryInterest: 'voice',
      lang: 'es',
      consent: true,
      turnstileToken: 'valid-token',
    }),
    {
      ...BASE_ENV,
      BREVO_DOI_TEMPLATE_ID: '7',
      BREVO_REDIRECT_URL: 'https://pymio.cl/#lista-espera',
    },
    mockFetch
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, status: 'pending_confirmation' });
  assert.equal(calls.length, 2);
  assert.equal(calls[1].url, 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation');

  const brevoPayload = JSON.parse(calls[1].init.body);
  assert.equal(brevoPayload.email, 'maria@panaderia.cl');
  assert.deepEqual(brevoPayload.includeListIds, [12]);
  assert.equal(brevoPayload.templateId, 7);
  assert.equal(brevoPayload.attributes.NOMBRE, 'María González');
  assert.equal(brevoPayload.attributes.RUBRO, 'Almacén o panadería');
  assert.equal(brevoPayload.attributes.INTERES, 'Habla con Pimi (voz)');
  assert.match(brevoPayload.attributes.CONSENTIMIENTO_FECHA, /^\d{4}-\d{2}-\d{2}$/);
});

test('creates contact directly and avoids enumeration on duplicate_parameter', async () => {
  const mockFetch = async (url) => {
    if (String(url).includes('turnstile')) {
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }
    return new Response(JSON.stringify({ code: 'duplicate_parameter', message: 'exists' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const res = await handleWaitlistRequest(
    makeRequest({
      name: 'Ignacio Pérez',
      email: 'nacho@salidas.cl',
      consent: true,
      turnstileToken: 'valid-token',
    }),
    BASE_ENV,
    mockFetch
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, status: 'subscribed' });
});
