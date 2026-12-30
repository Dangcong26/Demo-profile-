import { useRef, useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { personalInfo } from '../data/personal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string }
  | { type: 'unconfigured'; text: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const subjectRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Vui lòng nhập chủ đề (tối thiểu 3 ký tự).';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Vui lòng nhập nội dung (tối thiểu 10 ký tự).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'idle' });
      // Focus the first invalid field for keyboard & screen reader users
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.subject) subjectRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    const endpoint = personalInfo.contactEndpoint.trim();

    // Never simulate a fake success when no backend endpoint is configured
    if (!endpoint) {
      setStatus({
        type: 'unconfigured',
        text: `Form chưa được kết nối dịch vụ gửi email backend (chưa cấu hình VITE_CONTACT_ENDPOINT), nên tin nhắn chưa được gửi đi. Bạn vui lòng gửi trực tiếp tới ${personalInfo.email}.`,
      });
      return;
    }

    setStatus({ type: 'submitting' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setValues({ name: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        text: 'Tin nhắn của bạn đã được gửi thành công. Cảm ơn bạn đã liên hệ!',
      });
    } catch {
      setStatus({
        type: 'error',
        text: `Gửi tin nhắn thất bại do lỗi kết nối hoặc máy chủ. Vui lòng thử lại hoặc gửi email trực tiếp tới ${personalInfo.email}.`,
      });
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-cyan)]';

  const getFieldBorder = (hasError: boolean) =>
    hasError ? 'border-[var(--status-danger)]' : 'border-[var(--border-control)]';

  const bannerStyle =
    status.type === 'success'
      ? {
          color: 'var(--status-success)',
          backgroundColor: 'var(--status-success-bg)',
          borderColor: 'var(--status-success-border)',
        }
      : status.type === 'error'
      ? {
          color: 'var(--status-danger)',
          backgroundColor: 'var(--status-danger-bg)',
          borderColor: 'var(--status-danger-border)',
        }
      : {
          color: 'var(--status-warning)',
          backgroundColor: 'var(--status-warning-bg)',
          borderColor: 'var(--status-warning-border)',
        };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card rounded-[20px] p-6 sm:p-8"
      aria-label="Biểu mẫu liên hệ"
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Send a Message
        </h3>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          Trao đổi về cơ hội học tập, thực tập hoặc hợp tác dự án.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Full Name
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            value={values.name}
            onChange={(e) => {
              setValues({ ...values, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Nguyễn Văn A"
            className={`${inputBase} ${getFieldBorder(Boolean(errors.name))}`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              style={{ color: 'var(--status-danger)' }}
              className="mt-1.5 text-xs font-medium"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Email Address
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@example.com"
            className={`${inputBase} ${getFieldBorder(Boolean(errors.email))}`}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              style={{ color: 'var(--status-danger)' }}
              className="mt-1.5 text-xs font-medium"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
        >
          Subject
        </label>
        <input
          ref={subjectRef}
          id="contact-subject"
          type="text"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          value={values.subject}
          onChange={(e) => {
            setValues({ ...values, subject: e.target.value });
            if (errors.subject) setErrors({ ...errors, subject: undefined });
          }}
          placeholder="Hợp tác dự án / Trao đổi công việc..."
          className={`${inputBase} ${getFieldBorder(Boolean(errors.subject))}`}
        />
        {errors.subject && (
          <p
            id="contact-subject-error"
            role="alert"
            style={{ color: 'var(--status-danger)' }}
            className="mt-1.5 text-xs font-medium"
          >
            {errors.subject}
          </p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
        >
          Message
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          value={values.message}
          onChange={(e) => {
            setValues({ ...values, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Nhập nội dung bạn muốn trao đổi..."
          className={`${inputBase} resize-y ${getFieldBorder(Boolean(errors.message))}`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            style={{ color: 'var(--status-danger)' }}
            className="mt-1.5 text-xs font-medium"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* WCAG-AA semantic status banner (works in both Dark & Light modes) */}
      {status.type !== 'idle' && status.type !== 'submitting' && (
        <div
          role="status"
          style={bannerStyle}
          className="mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs font-medium leading-relaxed"
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status.type === 'submitting'}
        className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status.type === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Đang gửi...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-[var(--text-muted)]">
        Sẵn sàng tích hợp Formspree / EmailJS / API backend qua biến môi trường{' '}
        <code className="font-mono-code chip-neutral rounded px-1.5 py-0.5">
          VITE_CONTACT_ENDPOINT
        </code>
        .
      </p>
    </form>
  );
}
