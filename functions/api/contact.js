/**
 * Backend del formulario de contacto (Cloudflare Pages Function).
 * Recibe POST /api/contact y valida los campos básicos.
 */
export async function onRequestPost({ request }) {
  try {
    const data = await request.json();
    const name = String(data.name ?? '').trim();
    const email = String(data.email ?? '').trim();
    const message = String(data.message ?? '').trim();

    if (!name || !email || !message) {
      return json({ ok: false, error: 'Faltan campos obligatorios.' }, 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: 'El correo no es válido.' }, 400);
    }

    // Aquí se conecta el envío real (correo, webhook, etc.).
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'No se pudo leer la solicitud.' }, 400);
  }
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
