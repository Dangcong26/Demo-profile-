import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { ParticleBackground } from '../components/ParticleBackground';
import { useTypingText } from '../hooks/useTypingText';
import type { Theme } from '../hooks/useTheme';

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
    if (id === 'github') return <Github className="h-[18px] w-[18px]" />;
    if (id === 'linkedin') return <Linkedin className="h-[18px] w-[18px]" />;
    return <Facebook className="h-[18px] w-[18px]" />;
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* Layered animated dark-navy / cyan / purple background */}
      <div aria-hidden="true" className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-[var(--accent-blue)]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-drift-slow pointer-events-none absolute -right-20 top-24 h-[26rem] w-[26rem] rounded-full bg-[var(--accent-purple)]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute bottom-10 left-1/3 h-[20rem] w-[24rem] rounded-full bg-[var(--accent-cyan)]/14 blur-[110px]"
      />

      {/* Interactive particles */}
      <ParticleBackground theme={theme} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
          {/* Left copy */}
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              <span className="font-mono-code text-xs font-medium tracking-wide text-[var(--text-primary)]">
                {personalInfo.universityShort} · {personalInfo.cohort} · {personalInfo.major}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-code text-base font-medium text-[var(--accent-cyan)] sm:text-lg"
            >
              {personalInfo.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-2 text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.85rem]"
            >
              {personalInfo.fullName}
              <span className="text-gradient">.</span>
            </motion.h1>

            {/* Typing role line */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 min-h-[2rem]"
            >
              <p className="font-display text-lg font-semibold text-[var(--text-secondary)] sm:text-xl lg:text-2xl">
                <span className="text-gradient">{typedRole}</span>
                {!prefersReduced && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              {personalInfo.heroIntro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-blue)] via-[var(--accent-cyan)] to-[var(--accent-purple)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:opacity-95 hover:shadow-cyan-500/30"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Icons & quick meta */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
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
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                    >
                      {socialIcon(social.id)}
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title={`${social.label}: chưa cập nhật link trong src/data/personal.ts`}
                      aria-label={`${social.label} chưa cập nhật`}
                      className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 text-[var(--text-muted)] opacity-60"
                    >
                      {socialIcon(social.id)}
                    </span>
                  )
                )}
              </div>

              <span className="hidden h-5 w-px bg-[var(--border-subtle)] sm:block" aria-hidden="true" />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  {personalInfo.address}
                </span>
                <span className="font-mono-code">
                  {personalInfo.birthDate} ({age} tuổi)
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Avatar showcase with animated gradient aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[360px] items-center justify-center lg:max-w-[400px]"
          >
            {/* Outer ambient glow */}
            <div
              aria-hidden="true"
              className="animate-pulse-ring absolute inset-2 rounded-full bg-gradient-to-tr from-[var(--accent-blue)]/40 via-[var(--accent-cyan)]/35 to-[var(--accent-purple)]/40 blur-3xl"
            />

            {/* Orbiting subtle ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[var(--border-subtle)]"
            />

            {/* Gradient frame around avatar */}
            <div className="animate-gradient-border relative aspect-square w-[84%] rounded-full bg-gradient-to-tr from-[var(--accent-blue)] via-[var(--accent-cyan)] to-[var(--accent-purple)] p-[3px] shadow-2xl shadow-cyan-500/20">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-solid)]">
                {!avatarFailed ? (
                  <img
                    src={personalInfo.avatarUrl}
                    alt={`Ảnh đại diện của ${personalInfo.fullName}`}
                    onError={() => setAvatarFailed(true)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1530] via-[#0e1c40] to-[#1a133d] p-6 text-center">
                    <span className="font-display text-gradient text-5xl font-bold tracking-wider">
                      {personalInfo.monogram}
                    </span>
                    <span className="mt-2 font-display text-base font-semibold text-white">
                      {personalInfo.siteName}
                    </span>
                    <a
                      href={personalInfo.avatarSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 text-[11px] text-cyan-300 underline underline-offset-2"
                    >
                      Mở ảnh Google Drive
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Floating glass chips */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              className="surface-glass absolute -left-2 top-8 hidden rounded-2xl px-3.5 py-2.5 sm:block"
            >
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Focus
              </p>
              <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                Software · AI / ML
              </p>
            </motion.div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="surface-glass absolute -right-2 bottom-9 hidden rounded-2xl px-3.5 py-2.5 sm:block"
            >
              <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Cohort
              </p>
              <p className="font-display text-xs font-bold text-[var(--accent-cyan)]">
                {personalInfo.universityShort} · {personalInfo.cohort}
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          aria-label="Cuộn xuống phần giới thiệu"
          className="mx-auto mt-14 hidden items-center gap-2 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cyan)] lg:flex"
        >
          <span>Scroll Down</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
