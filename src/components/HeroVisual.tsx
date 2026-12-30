import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/personal';

/**
 * Abstract High-Tech Developer Graphic for the Hero right column:
 * - Animated layered gradient orb (Indigo -> Violet -> Cyan)
 * - Rotating orbital tech ring
 * - Floating glass IDE window with factual profile code snippet
 * - Floating avatar portrait badge (Google Drive + CH monogram fallback)
 * - Floating AI/ML capability chip
 */
export function HeroVisual() {
  const prefersReduced = useReducedMotion();
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[500px] lg:max-w-none"
    >
      {/* Animated Sky Blue Gradient Orbs behind graphic */}
      <div
        aria-hidden="true"
        className="animate-orb-float pointer-events-none absolute -right-10 -top-12 h-72 w-72 rounded-full bg-[#38BDF8]/32 blur-[85px]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-float-slow pointer-events-none absolute -bottom-12 -left-6 h-64 w-64 rounded-full bg-[#0EA5E9]/24 blur-[85px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-10 h-40 w-40 rounded-full bg-[#BAE6FD]/45 blur-[60px] dark:bg-[#0284C7]/25"
      />

      {/* Orbital thin geometric ring */}
      <div
        aria-hidden="true"
        className="animate-orb-spin pointer-events-none absolute inset-2 -z-0 hidden rounded-full border border-dashed border-[#0EA5E9]/35 sm:block"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#0EA5E9] shadow-[0_0_14px_#0EA5E9]" />
        <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
      </div>

      {/* Central Floating Developer Code Window */}
      <div className="relative z-10 overflow-hidden rounded-2xl border border-[#0EA5E9]/25 bg-[#0C1D33] shadow-[0_30px_70px_-24px_rgba(2,132,199,0.38)] backdrop-blur-xl">
        {/* Window Top Accent Line */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#7DD3FC]"
        />

        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-sky-900/60 bg-[#081526] px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono-code text-[11px] text-sky-200/75">
            conghai.profile.ts
          </span>
          <span className="font-mono-code rounded bg-sky-500/20 px-2 py-0.5 text-[10px] font-medium text-sky-300">
            TS
          </span>
        </div>

        {/* Code Content (strictly factual personal data!) */}
        <pre className="font-mono-code overflow-x-auto p-5 text-[12.5px] leading-[1.78] text-slate-100 sm:p-6 sm:text-[13px]">
          <code>
            <span className="text-sky-300">const</span>{' '}
            <span className="text-[#38BDF8]">developer</span>{' '}
            <span className="text-slate-400">=</span> {'{\n'}
            {'  '}
            <span className="text-sky-200">name</span>
            <span className="text-slate-400">:</span>{' '}
            <span className="text-emerald-300">"{personalInfo.fullName}"</span>,{'\n'}
            {'  '}
            <span className="text-sky-200">brand</span>
            <span className="text-slate-400">:</span>{' '}
            <span className="text-emerald-300">"{personalInfo.siteName}"</span>,{'\n'}
            {'  '}
            <span className="text-sky-200">school</span>
            <span className="text-slate-400">:</span>{' '}
            <span className="text-emerald-300">"{personalInfo.universityShort} ({personalInfo.cohort})"</span>,{'\n'}
            {'  '}
            <span className="text-sky-200">major</span>
            <span className="text-slate-400">:</span>{' '}
            <span className="text-emerald-300">"{personalInfo.major}"</span>,{'\n'}
            {'  '}
            <span className="text-sky-200">focus</span>
            <span className="text-slate-400">:</span> [{'\n'}
            {'    '}
            <span className="text-cyan-300">"Software Engineering"</span>,{'\n'}
            {'    '}
            <span className="text-cyan-300">"Artificial Intelligence"</span>,{'\n'}
            {'    '}
            <span className="text-cyan-300">"Machine Learning"</span>,{'\n'}
            {'  '}],{'\n'}
            {'  '}
            <span className="text-sky-200">stack</span>
            <span className="text-slate-400">:</span> [
            <span className="text-amber-200">"Python"</span>,{' '}
            <span className="text-amber-200">"TS"</span>,{' '}
            <span className="text-amber-200">"React"</span>,{' '}
            <span className="text-amber-200">"FastAPI"</span>],{'\n'}
            {'};'}
          </code>
        </pre>

        {/* Bottom terminal status strip */}
        <div className="flex items-center justify-between border-t border-sky-900/60 bg-[#081526] px-4 py-2.5 text-[11px]">
          <span className="font-mono-code inline-flex items-center gap-2 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ADE80]" />
            ready · building projects
          </span>
          <span className="font-mono-code text-sky-200/60">UTF-8</span>
        </div>
      </div>

      {/* Floating Avatar Portrait Badge (Top-Right overlap) */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-2 -top-8 z-20 sm:-right-5 sm:-top-10"
      >
        <div className="rounded-full bg-gradient-to-tr from-[#0369A1] via-[#0EA5E9] to-[#7DD3FC] p-[3px] shadow-[0_14px_34px_-10px_rgba(2,132,199,0.55)]">
          <div className="h-20 w-20 overflow-hidden rounded-full bg-white sm:h-24 sm:w-24">
            {!avatarFailed ? (
              <img
                src={personalInfo.avatarUrl}
                alt={`Ảnh đại diện của ${personalInfo.fullName}`}
                onError={() => setAvatarFailed(true)}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#E0F2FE] text-center">
                <span className="font-display text-gradient text-2xl font-extrabold">
                  {personalInfo.monogram}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Floating AI / ML Domain Pill (Bottom-Left overlap) */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
        className="surface-glass absolute -bottom-6 left-2 z-20 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:-left-5 sm:flex"
      >
        <span className="chip-accent flex h-9 w-9 items-center justify-center rounded-xl">
          <Cpu className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Track
          </p>
          <p className="font-display flex items-center gap-1 text-xs font-bold text-[var(--text-main)]">
            <span>NLP · LLM · XGBoost</span>
            <Sparkles className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
