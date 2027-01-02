import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
import { SpotlightCard } from '../components/SpotlightCard';

type CopyState = 'idle' | 'copied' | 'error';

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const prefersReduced = useReducedMotion();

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
    if (id === 'github') return <Github className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    if (id === 'linkedin') return <Linkedin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    return <Facebook className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondary)]/55 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#38BDF8]/18 blur-[64px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#0EA5E9]/14 blur-[60px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="08 / Contact"
          title="Let's build"
          highlight="something meaningful"
          description="Sẵn sàng trao đổi về cơ hội học tập, dự án phần mềm hoặc nghiên cứu AI / Machine Learning."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Glowing Contact Cards (5 cols) */}
          <div className="space-y-4 lg:col-span-5">
            <SpotlightCard
              delay={0}
              className="flex items-center justify-between gap-4 rounded-2xl p-5 backdrop-blur-md"
            >
              <div className="relative z-10 flex min-w-0 items-center gap-4">
                <span className="chip-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Mail className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="block truncate text-sm font-semibold text-[var(--text-main)] transition-colors hover:text-[var(--highlight-text)]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={handleCopyEmail}
                aria-label="Sao chép địa chỉ email"
                className="chip-neutral relative z-10 inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-main)] transition-colors hover:border-[var(--border-glow)]"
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
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    <span>Sao chép</span>
                  </>
                )}
              </motion.button>
            </SpotlightCard>

            <SpotlightCard delay={0.05} className="rounded-2xl backdrop-blur-md">
              <a
                href={`tel:${personalInfo.phone}`}
                className="relative z-10 flex items-center gap-4 p-5"
              >
                <span className="chip-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Phone className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-main)]">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>
            </SpotlightCard>

            <SpotlightCard delay={0.1} className="rounded-2xl p-5 backdrop-blur-md">
              <div className="relative z-10 flex items-center gap-4">
                <span className="chip-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <MapPin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-main)]">
                    {personalInfo.address}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard delay={0.15} className="rounded-2xl p-5 backdrop-blur-md">
              <div className="relative z-10">
                <p className="font-mono-code mb-3.5 text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Social Profiles
                </p>
                <div className="space-y-2.5">
                  {personalInfo.socials.map((social) =>
                    social.url ? (
                      <motion.a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={prefersReduced ? undefined : { x: 4 }}
                        className="group flex min-h-[46px] items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm transition-colors hover:border-[var(--border-glow)] hover:text-[var(--highlight-text)]"
                      >
                        <span className="flex items-center gap-3 font-semibold text-[var(--text-main)]">
                          <span className="text-[var(--highlight-text)] transition-transform duration-200 group-hover:scale-110">
                            {socialIcon(social.id)}
                          </span>
                          {social.label}
                        </span>
                        <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                          {social.handle}
                        </span>
                      </motion.a>
                    ) : (
                      <div
                        key={social.id}
                        className="flex min-h-[46px] items-center justify-between rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-secondary)]/50 px-4 py-3 text-sm opacity-75"
                      >
                        <span className="flex items-center gap-3 font-medium text-[var(--text-secondary)]">
                          {socialIcon(social.id)}
                          {social.label}
                        </span>
                        <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                          [TỰ ĐIỀN]
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
