const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

export function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = 'Enviando…';

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'No se pudo enviar el mensaje.');
      }

      form.reset();
      status.textContent = 'Mensaje enviado. Te responderemos pronto.';
    } catch (error) {
      status.textContent =
        error instanceof Error
          ? error.message
          : 'Ocurrió un error al enviar el formulario.';
    }
  });
}
