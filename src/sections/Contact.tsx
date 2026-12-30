import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { personalInfo } from '../data/personal';
import { SectionTitle } from '../components/SectionTitle';
import { ContactForm } from '../components/ContactForm';

type CopyState = 'idle' | 'copied' | 'error';

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2200);
    } catch {
      setCopyState('error');
      window.setTimeout(() => setCopyState('idle'), 2800);
    }
  };

  const socialIcon = (id: 'github' | 'linkedin' | 'facebook') => {
    if (id === 'github') return <Github className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    if (id === 'linkedin') return <Linkedin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
    return <Facebook className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-[72px] sm:py-[104px]"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="08 / Contact"
          title="Let's"
          highlight="Connect"
          description="Sẵn sàng trao đổi về cơ hội học tập, dự án phần mềm hoặc nghiên cứu AI / Machine Learning."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Info (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email card with explicit copy feedback */}
            <div className="surface-card flex items-center justify-between gap-4 rounded-[20px] p-5">
              <div className="flex min-w-0 items-center gap-4">
                <span className="chip-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="block truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Sao chép địa chỉ email"
                className="chip-neutral inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-3.5 w-3.5" style={{ color: 'var(--status-success)' }} aria-hidden="true" />
                    <span>Đã chép</span>
                  </>
                ) : copyState === 'error' ? (
                  <>
                    <AlertCircle className="h-3.5 w-3.5" style={{ color: 'var(--status-danger)' }} aria-hidden="true" />
                    <span>Lỗi chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <a
              href={`tel:${personalInfo.phone}`}
              className="surface-card surface-card-interactive flex items-center gap-4 rounded-[20px] p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-blue)]">
                <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Phone
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.phone}
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="surface-card flex items-center gap-4 rounded-[20px] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-indigo)]">
                <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.address}
                </p>
              </div>
            </div>

            {/* Social profiles */}
            <div className="surface-card rounded-[20px] p-5">
              <p className="font-mono-code mb-3.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Social Profiles
              </p>
              <div className="space-y-2.5">
                {personalInfo.socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-sm transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)]"
                    >
                      <span className="flex items-center gap-3 font-semibold text-[var(--text-primary)]">
                        <span className="text-[var(--accent-cyan)]">{socialIcon(social.id)}</span>
                        {social.label}
                      </span>
                      <span className="font-mono-code text-xs text-[var(--text-muted)]">
                        {social.handle}
                      </span>
                    </a>
                  ) : (
                    <div
                      key={social.id}
                      className="flex min-h-[46px] items-center justify-between rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 px-4 py-3 text-sm opacity-75"
                    >
                      <span className="flex items-center gap-3 font-medium text-[var(--text-secondary)]">
                        {socialIcon(social.id)}
                        {social.label}
                      </span>
                      <span className="font-mono-code text-xs text-[var(--text-muted)]">
                        [TỰ ĐIỀN]
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
