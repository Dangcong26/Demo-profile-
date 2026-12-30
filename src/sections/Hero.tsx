import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { HeroVisual } from '../components/HeroVisual';
import { useTypingText } from '../hooks/useTypingText';
import { scrollToSection } from '../utils/scroll';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const typedRole = useTypingText(personalInfo.typingRoles, {
    disabled: Boolean(prefersReduced),
  });
  const age = calculateAge(personalInfo.birthISO);

  const nameParts = personalInfo.fullName.trim().split(' ');
  const lastName = nameParts.pop() ?? '';
  const firstPart = nameParts.join(' ');

  const socialIcon = (id: 'github' | 'linkedin' | 'facebook') => {
    if (id === 'github') return <Github className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />;
    if (id === 'linkedin') return <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />;
    return <Facebook className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />;
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20"
    >
      {/* Dramatic Ambient Backdrop */}
      <div aria-hidden="true" className="bg-grid-masked pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-14%] h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#38BDF8]/25 via-[#BAE6FD]/35 to-[#0EA5E9]/20 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="chip-accent mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={1.9} aria-hidden="true" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em]">
                {personalInfo.universityShort} · {personalInfo.cohort}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-mono-code text-sm font-medium text-[var(--highlight-text)] sm:text-base"
            >
              {personalInfo.greeting}
            </motion.p>

            {/* Bold oversized name focal point */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-2 text-balance text-5xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[var(--text-main)] sm:text-6xl lg:text-[4.35rem]"
            >
              {firstPart}{' '}
              <span className="text-gradient">{lastName}</span>
              <span className="text-[#0EA5E9]">.</span>
            </motion.h1>

            {/* Typing role line with electric highlight */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16 }}
              className="mt-5 min-h-[2.2rem]"
            >
              <p className="font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
                <span className="text-[var(--indigo-text)]">{typedRole}</span>
                {!prefersReduced && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            </motion.div>

            {/* Concise value statement */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22 }}
              className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem]"
            >
              {personalInfo.heroIntro}
            </motion.p>

            {/* High-impact Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-gradient group inline-flex min-h-[50px] items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-xl border border-[var(--border-control)] bg-[var(--bg-card)]/70 px-7 py-3.5 text-sm font-semibold text-[var(--text-main)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--highlight)] hover:text-[var(--highlight-text)]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-4"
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
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-glow)] hover:text-[var(--highlight-text)]"
                    >
                      {socialIcon(social.id)}
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title={`${social.label}: chưa cập nhật link trong src/data/personal.ts`}
                      aria-label={`${social.label} chưa cập nhật`}
                      className="flex h-11 w-11 cursor-default items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-card)]/50 text-[var(--text-secondary)] opacity-55"
                    >
                      {socialIcon(social.id)}
                    </span>
                  )
                )}
              </div>

              <span className="hidden h-5 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={1.8} aria-hidden="true" />
                {personalInfo.address}
              </span>
            </motion.div>
          </div>

          {/* Right Abstract Tech Graphic + Orb + Avatar */}
          <div className="lg:col-span-6 lg:pl-4">
            <HeroVisual />
          </div>
        </div>

        {/* Bottom Architectural Identity Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="bento-card mt-16 grid grid-cols-2 gap-6 rounded-2xl p-5 sm:p-6 lg:mt-20 lg:grid-cols-4"
        >
          <div>
            <p className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              University
            </p>
            <p className="font-display mt-1 text-sm font-bold text-[var(--text-main)] sm:text-base">
              {personalInfo.universityShort} · ĐHQGHN
            </p>
          </div>
          <div>
            <p className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Major &amp; Cohort
            </p>
            <p className="font-display mt-1 text-sm font-bold text-[var(--text-main)] sm:text-base">
              {personalInfo.major} · {personalInfo.cohort}
            </p>
          </div>
          <div>
            <p className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Core Focus
            </p>
            <p className="font-display mt-1 text-sm font-bold text-[var(--indigo-text)] sm:text-base">
              Software Eng &amp; AI/ML
            </p>
          </div>
          <div>
            <p className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Born
            </p>
            <p className="font-display mt-1 text-sm font-bold text-[var(--text-main)] sm:text-base">
              {personalInfo.birthDate} ({age} tuổi)
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
