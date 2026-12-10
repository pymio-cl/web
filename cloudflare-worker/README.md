# Worker de Lista de Espera (`pymio.cl`)

Este Worker gratuito de **Cloudflare** recibe las inscripciones del formulario de lista de espera de `pymio.cl`, verifica el token invisible de **Cloudflare Turnstile** del lado del servidor y guarda el contacto en **Brevo** sin exponer ninguna clave privada en GitHub Pages.

## 1. Configurar Brevo (plan gratuito)

1. Crea una cuenta gratuita en Brevo y crea una lista llamada por ejemplo `Lista de espera demo Pymio` (anota su **List ID** numérico).
2. En **Contactos → Configuración → Atributos de contacto**, crea los atributos:
   - Texto: `NOMBRE`, `RUBRO`, `INTERES`, `ORIGEN`, `IDIOMA`
   - Date (fecha `YYYY-MM-DD`): `CONSENTIMIENTO_FECHA`
3. *(Recomendado)* Crea una plantilla de correo de **Double Opt-In** en Brevo (con tag `optin` y enlace `{{ doubleoptin }}`), actívala (`Save & activate`) y anota su **Template ID numérico** (en la lista de **Marketing → Templates**, debajo o junto al nombre sale como `ID #12`, o en la URL de edición `app.brevo.com/templates/email/edit/12`; no uses el enlace `/import/...`).
4. En **SMTP & API → API Keys**, genera una API Key privada (nunca la pongas en el frontend ni en Git).

## 2. Configurar Cloudflare Turnstile

1. En tu panel de Cloudflare → **Turnstile**, agrega un sitio para `pymio.cl` (y `localhost` si quieres probar localmente).
2. Elige modo **Invisible** (o **Managed** si quieres que solo aparezca en casos sospechosos).
3. Copia el **Site Key** (público) y el **Secret Key** (privado).

## 3. Desplegar el Cloudflare Worker

Desde `pymio-web/cloudflare-worker/`:

```bash
npx wrangler login
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put BREVO_API_KEY
npx wrangler secret put BREVO_LIST_ID
# Opcional para Double Opt-In:
npx wrangler secret put BREVO_DOI_TEMPLATE_ID
npx wrangler secret put BREVO_REDIRECT_URL

npx wrangler deploy
```

Anota la URL pública del Worker (por ejemplo `https://pymio-waitlist-worker.<tu-subdominio>.workers.dev` o `https://waitlist.pymio.cl`).

## 4. Conectar GitHub Pages (`pymio-web`)

En tu repositorio de GitHub → **Settings → Secrets and variables → Actions → Variables**, agrega estas dos **Variables** públicas (no hace falta que sean secrets):

- `NEXT_PUBLIC_WAITLIST_ENDPOINT`: URL de tu Cloudflare Worker.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: el **Site Key** público de Turnstile.

Para probar en local, copia `.env.example` a `.env.local` (ignorado por Git) y completa esas mismas dos variables públicas.
