import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { ParticleBackground } from '../components/ParticleBackground';
import { useTypingText } from '../hooks/useTypingText';
import type { Theme } from '../hooks/useTheme';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  theme: Theme;
}

export function Hero({ theme }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [avatarFailed, setAvatarFailed] = useState(false);
  const typedRole = useTypingText(personalInfo.typingRoles, {
    disabled: Boolean(prefersReduced),
  });
  const age = calculateAge(personalInfo.birthISO);

  const socialIcon = (id: 'github' | 'linkedin' | 'facebook') => {
    if (id === 'github') return <Github className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />;
    if (id === 'linkedin') return <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />;
    return <Facebook className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />;
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-0px)] items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* Restrained background layers: subtle tech-grid + single drifting radial glow + light particle network */}
      <div aria-hidden="true" className="bg-tech-grid pointer-events-none absolute inset-0 opacity-80" />
      <div
        aria-hidden="true"
        className="animate-hero-glow pointer-events-none absolute right-[-8%] top-[6%] h-[30rem] w-[30rem] rounded-full bg-[var(--accent-primary)]/16 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-6%] h-[22rem] w-[22rem] rounded-full bg-[var(--accent-cyan)]/10 blur-[100px]"
      />
      <ParticleBackground theme={theme} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="chip-accent mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
            >
              <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono-code text-xs font-medium tracking-wide">
                {personalInfo.universityShort} · {personalInfo.cohort} · {personalInfo.major}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-code text-sm font-medium text-[var(--accent-cyan)] sm:text-base"
            >
              {personalInfo.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-2 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[4rem]"
            >
              {personalInfo.fullName}
              <span className="text-[var(--accent-cyan)]">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 min-h-[2rem]"
            >
              <p className="font-display text-lg font-semibold text-[var(--text-secondary)] sm:text-xl lg:text-[1.45rem]">
                <span className="text-gradient">{typedRole}</span>
                {!prefersReduced && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem]"
            >
              {personalInfo.heroIntro}
            </motion.p>

            {/* WCAG-AA Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)]"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links & Quick Meta */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5 border-t border-[var(--border-subtle)] pt-6"
            >
              <div className="flex items-center gap-2.5">
                {personalInfo.socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — ${social.handle}`}
                      title={`${social.label} (${social.handle})`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)] sm:h-10 sm:w-10"
                    >
                      {socialIcon(social.id)}
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title={`${social.label}: chưa cập nhật link trong src/data/personal.ts`}
                      aria-label={`${social.label} chưa cập nhật`}
                      className="flex h-11 w-11 cursor-default items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] opacity-65 sm:h-10 sm:w-10"
                    >
                      {socialIcon(social.id)}
                    </span>
                  )
                )}
              </div>

              <span className="hidden h-5 w-px bg-[var(--border-subtle)] sm:block" aria-hidden="true" />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" strokeWidth={1.75} aria-hidden="true" />
                  {personalInfo.address}
                </span>
                <span className="font-mono-code">
                  {personalInfo.birthDate} ({age} tuổi)
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Avatar Focal Point (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[340px] items-center justify-center lg:col-span-5 lg:max-w-[390px]"
          >
            {/* Subtle frame ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[var(--border-subtle)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[var(--accent-primary)]/14 blur-2xl"
            />

            <div className="relative aspect-square w-[84%] rounded-full border-2 border-[var(--border-accent)] bg-[var(--bg-surface)] p-1.5 shadow-[var(--shadow-card)]">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                {!avatarFailed ? (
                  <img
                    src={personalInfo.avatarUrl}
                    alt={`Ảnh đại diện của ${personalInfo.fullName}`}
                    onError={() => setAvatarFailed(true)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-elevated)] p-6 text-center">
                    <span className="font-display text-gradient text-5xl font-bold tracking-wider">
                      {personalInfo.monogram}
                    </span>
                    <span className="mt-2 font-display text-base font-semibold text-[var(--text-primary)]">
                      {personalInfo.siteName}
                    </span>
                    <a
                      href={personalInfo.avatarSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 text-xs text-[var(--accent-cyan)] underline underline-offset-2"
                    >
                      Mở ảnh Google Drive
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Two restrained floating glass metadata chips */}
            <div className="surface-glass absolute -left-1 top-7 hidden rounded-[12px] px-3.5 py-2.5 sm:block">
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Focus
              </p>
              <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                Software · AI / ML
              </p>
            </div>

            <div className="surface-glass absolute -right-1 bottom-7 hidden rounded-[12px] px-3.5 py-2.5 sm:block">
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Cohort
              </p>
              <p className="font-display text-xs font-bold text-[var(--accent-cyan)]">
                {personalInfo.universityShort} · {personalInfo.cohort}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
