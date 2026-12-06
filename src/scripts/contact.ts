/**
 * Contact form.
 * - Enquiries are posted to /api/enquiry, which emails them to the studio inbox through Resend.
 * - If sending fails, the visitor's email app opens with the enquiry filled in.
 */
export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const note = form.querySelector<HTMLElement>('[data-form-note]');
  const to = form.dataset.email ?? '';

  // A "Start a project" link from a service page opens /contact/?type=Website (etc.): tick that option.
  const wanted = new URLSearchParams(window.location.search).get('type');
  if (wanted) {
    const option = Array.from(form.querySelectorAll<HTMLInputElement>('input[name="type"]')).find((i) => i.value === wanted);
    if (option) option.checked = true;
  }

  const say = (text: string, kind: 'error' | 'success' | '' = '') => {
    if (!note) return;
    note.textContent = text;
    note.classList.toggle('is-error', kind === 'error');
    note.classList.toggle('is-success', kind === 'success');
  };

  form.querySelectorAll('input, textarea').forEach((el) =>
    el.addEventListener('input', () => el.removeAttribute('aria-invalid')),
  );

  const openEmail = (data: FormData) => {
    const subject = `Project enquiry: ${data.get('type')} from ${data.get('name')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone / WhatsApp: ${data.get('phone') || '-'}`,
      `Company: ${data.get('company') || '-'}`,
      `Project type: ${data.get('type')}`,
      '',
      String(data.get('message')),
    ].join('\n');
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    say(`Your email app should open with the message ready to send. If it doesn't, email us at ${to}.`);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const required = ['name', 'email', 'message'].map(
      (n) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement,
    );

    let firstInvalid: HTMLElement | null = null;
    for (const field of required) {
      const ok = field.value.trim() !== '' && field.checkValidity();
      field.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      say('Please add your name, a valid email and a few words about the project.', 'error');
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    form.classList.add('is-sending');
    say('Sending…');
    try {
      const payload = Object.fromEntries(data.entries());
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, botcheck: data.has('botcheck') }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || res.statusText);
      form.reset();
      say("Thanks! Your enquiry is with us. We'll reply within one working day.", 'success');
    } catch {
      say('Sending failed, so we opened your email app instead.', 'error');
      openEmail(data);
    } finally {
      form.classList.remove('is-sending');
    }
  });
}
