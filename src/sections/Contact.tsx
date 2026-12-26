import { useState } from 'react';
import { motion } from 'framer-motion';
import {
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

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const socialIcon = (id: 'github' | 'linkedin' | 'facebook') => {
    if (id === 'github') return <Github className="h-5 w-5" />;
    if (id === 'linkedin') return <Linkedin className="h-5 w-5" />;
    return <Facebook className="h-5 w-5" />;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[var(--accent-purple)]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[var(--accent-blue)]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="08 / Contact"
          title="Let's"
          highlight="Connect"
          description="Sẵn sàng trao đổi về cơ hội học tập, dự án phần mềm hoặc nghiên cứu AI / Machine Learning."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Left info column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-4"
          >
            {/* Email card */}
            <div className="surface-glass flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-[var(--accent-cyan)]">
                  <Mail className="h-5 w-5" />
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
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Đã chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <a
              href={`tel:${personalInfo.phone}`}
              className="surface-glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-[var(--accent-blue)]">
                <Phone className="h-5 w-5" />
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
            <div className="surface-glass flex items-center gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-[var(--accent-purple)]">
                <MapPin className="h-5 w-5" />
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
            <div className="surface-glass rounded-2xl p-5">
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
                      className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-4 py-3 text-sm transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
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
                      className="flex items-center justify-between rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 px-4 py-3 text-sm opacity-75"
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

          {/* Right form column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
