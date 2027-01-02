import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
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
import { MagneticButton } from '../components/MagneticButton';
import { useTypingText } from '../hooks/useTypingText';
import { scrollToSection } from '../utils/scroll';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const typedRole = useTypingText(personalInfo.typingRoles, {
    disabled: Boolean(prefersReduced),
  });
  const age = calculateAge(personalInfo.birthISO);

  // Subtle decorative background parallax only (never parallax body text!)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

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
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20"
    >
      {/* Decorative Parallax Horizon Aura */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[28rem] w-[58rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#38BDF8]/24 via-[#BAE6FD]/30 to-[#0EA5E9]/20 blur-[68px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy with Staggered Entrance */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            <motion.div variants={itemVariants}>
              <div className="chip-accent mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em]">
                  {personalInfo.universityShort} · {personalInfo.cohort}
                </span>
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="font-mono-code text-sm font-medium text-[var(--highlight-text)] sm:text-base"
            >
              {personalInfo.greeting}
            </motion.p>

            {/* Masked Text Reveal + Animated Gradient Name */}
            <div className="mt-2 overflow-hidden pb-2">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-balance text-5xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[var(--text-main)] sm:text-6xl lg:text-[4.35rem]"
              >
                {firstPart}{' '}
                <span className="text-gradient-animated">{lastName}</span>
                <span className="text-[#0EA5E9]">.</span>
              </motion.h1>
            </div>

            <motion.div variants={itemVariants} className="mt-4 min-h-[2.2rem]">
              <p className="font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
                <span className="text-[var(--indigo-text)]">{typedRole}</span>
                {!prefersReduced && <span className="typing-cursor" aria-hidden="true" />}
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem]"
            >
              {personalInfo.heroIntro}
            </motion.p>

            {/* Magnetic Dual CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                className="btn-gradient group inline-flex min-h-[50px] items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('contact')}
                strength={0.18}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-xl border border-[var(--border-control)] bg-[var(--bg-card)] px-7 py-3.5 text-sm font-semibold text-[var(--text-main)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--highlight)] hover:text-[var(--highlight-text)]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Contact Me</span>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <div className="flex items-center gap-2.5">
                {personalInfo.socials.map((social) =>
                  social.url ? (
                    <motion.a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReduced ? undefined : { y: -3, scale: 1.05 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                      aria-label={`${social.label} — ${social.handle}`}
                      title={`${social.label} (${social.handle})`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] backdrop-blur-md transition-colors hover:border-[var(--border-glow)] hover:text-[var(--highlight-text)]"
                    >
                      {socialIcon(social.id)}
                    </motion.a>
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
          </motion.div>

          {/* Right Interactive Orb & IDE Visual with subtle scroll parallax */}
          <motion.div
            style={prefersReduced ? undefined : { y: visualParallaxY }}
            className="lg:col-span-6 lg:pl-4"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Bottom Architectural Identity Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="bento-card mt-16 grid grid-cols-2 gap-6 rounded-2xl p-5 backdrop-blur-md sm:p-6 lg:mt-20 lg:grid-cols-4"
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
