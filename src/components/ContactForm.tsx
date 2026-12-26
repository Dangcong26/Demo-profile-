import { useState, type FormEvent } from 'react';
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
      return;
    }

    const endpoint = personalInfo.contactEndpoint.trim();

    // Không giả lập gửi thành công khi chưa tích hợp backend / dịch vụ email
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
    'w-full rounded-xl border bg-[var(--bg-secondary)]/65 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]/40';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-glass rounded-3xl p-6 sm:p-8"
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
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder="Nguyễn Văn A"
            className={`${inputBase} ${
              errors.name ? 'border-rose-500/70' : 'border-[var(--border-subtle)] focus:border-[var(--accent-cyan)]'
            }`}
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@example.com"
            className={`${inputBase} ${
              errors.email ? 'border-rose-500/70' : 'border-[var(--border-subtle)] focus:border-[var(--accent-cyan)]'
            }`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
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
          id="contact-subject"
          type="text"
          value={values.subject}
          onChange={(e) => setValues({ ...values, subject: e.target.value })}
          placeholder="Hợp tác dự án / Trao đổi công việc..."
          className={`${inputBase} ${
            errors.subject ? 'border-rose-500/70' : 'border-[var(--border-subtle)] focus:border-[var(--accent-cyan)]'
          }`}
        />
        {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Nhập nội dung bạn muốn trao đổi..."
          className={`${inputBase} resize-y ${
            errors.message ? 'border-rose-500/70' : 'border-[var(--border-subtle)] focus:border-[var(--accent-cyan)]'
          }`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
      </div>

      {/* Honest status banner */}
      {status.type !== 'idle' && status.type !== 'submitting' && (
        <div
          role="status"
          className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
            status.type === 'success'
              ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
              : status.type === 'error'
              ? 'border-rose-400/40 bg-rose-500/10 text-rose-300'
              : 'border-amber-400/40 bg-amber-500/10 text-amber-300'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status.type === 'submitting'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-blue)] via-[var(--accent-cyan)] to-[var(--accent-purple)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:opacity-95 hover:shadow-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status.type === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Đang gửi...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </button>

      <p className="mt-3 text-center text-[11.5px] text-[var(--text-muted)]">
        Sẵn sàng tích hợp Formspree / EmailJS / API backend qua biến môi trường{' '}
        <code className="font-mono-code rounded bg-[var(--bg-secondary)] px-1.5 py-0.5">
          VITE_CONTACT_ENDPOINT
        </code>
        .
      </p>
    </form>
  );
}
