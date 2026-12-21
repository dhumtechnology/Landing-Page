/**
 * Backend del formulario de contacto.
 * Recibe POST /api/contact y valida los campos básicos.
 */
export async function onRequestPost() {
  return new Response(JSON.stringify({ ok: false, error: 'Not implemented' }), {
    status: 501,
    headers: { 'Content-Type': 'application/json' },
  });
}
