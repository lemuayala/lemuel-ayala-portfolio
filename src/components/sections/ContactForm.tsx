import { lazy, Suspense, useRef, useState, useSyncExternalStore, type SubmitEvent } from 'react';
import type ReCAPTCHA from 'react-google-recaptcha';
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, RECAPTCHA_SITE_KEY } from 'astro:env/client';
import type { UiDictionary } from '@/i18n/ui';

/** El widget de reCAPTCHA se descarga recién cuando el formulario está en pantalla. */
const ReCaptcha = lazy(() => import('react-google-recaptcha'));

type Status = 'idle' | 'sending' | 'success' | 'error';
type Theme = 'dark' | 'light';

interface Props {
  labels: UiDictionary['contact']['form'];
  email: string;
}

const isConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY && RECAPTCHA_SITE_KEY);

/** El tema vive en <html data-theme>; el widget se suscribe al evento que emite src/scripts/theme.ts. */
function subscribeTheme(onChange: () => void) {
  window.addEventListener('themechange', onChange);
  return () => window.removeEventListener('themechange', onChange);
}
const readTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const serverTheme = (): Theme => 'dark';

const fieldClass =
  'min-h-12 w-full rounded-xl border border-line-strong bg-bg px-4 text-[0.9375rem] text-fg placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2';
const labelClass = 'text-xs tracking-[0.12em] text-muted uppercase';

export default function ContactForm({ labels, email }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  // Sin las claves no se muestra un formulario que no puede enviar (ni un atajo para saltear el captcha).
  if (!isConfigured) {
    return (
      <p className="rounded-xl border border-line-strong p-5 text-[0.9375rem] leading-relaxed text-muted">
        {labels.unavailable}{' '}
        <a className="link" href={`mailto:${email}`}>
          {email}
        </a>
      </p>
    );
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captchaToken) {
      setStatus('error');
      setMessage(labels.recaptchaError);
      return;
    }
    const form = event.currentTarget;
    setStatus('sending');
    setMessage(labels.sending);
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(EMAILJS_SERVICE_ID!, EMAILJS_TEMPLATE_ID!, form, { publicKey: EMAILJS_PUBLIC_KEY! });
      form.reset();
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
      setStatus('success');
      setMessage(labels.success);
    } catch (error) {
      console.error('EmailJS:', error);
      setStatus('error');
      setMessage(labels.error);
    }
  }

  const sending = status === 'sending';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-name" className={labelClass}>
          {labels.name}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder={labels.namePlaceholder}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className={labelClass}>
          {labels.email}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={labels.emailPlaceholder}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className={labelClass}>
          {labels.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder={labels.messagePlaceholder}
          className={`${fieldClass} resize-y py-3.5`}
        />
      </div>

      <Suspense fallback={<div className="h-[78px]" />}>
        <ReCaptcha
          key={theme}
          ref={recaptchaRef}
          sitekey={RECAPTCHA_SITE_KEY!}
          theme={theme}
          onChange={(token) => setCaptchaToken(token)}
          onExpired={() => setCaptchaToken(null)}
        />
      </Suspense>

      <button type="submit" disabled={sending} className="btn btn-solid min-h-13 w-full disabled:opacity-60">
        {sending ? labels.sending : labels.submit}
      </button>

      <p
        role={status === 'error' ? 'alert' : 'status'}
        aria-live="polite"
        className={status === 'error' ? 'text-sm text-danger' : 'text-sm text-accent-ink'}
      >
        {status === 'idle' ? '' : message}
      </p>
    </form>
  );
}
