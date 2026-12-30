import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import type { SkillAccent, SkillGroup } from '../data/skills';

const iconMap = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  wrench: Wrench,
};

const accentStyles: Record<
  SkillAccent,
  { bar: string; iconBg: string; dot: string; glow: string }
> = {
  indigo: {
    bar: 'from-[#0369A1] to-[#0EA5E9]',
    iconBg: 'bg-[#E0F2FE] text-[#0369A1] ring-[#0284C7]/25 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-sky-400/30',
    dot: 'bg-[#0284C7]',
    glow: 'from-[#38BDF8]/18',
  },
  violet: {
    bar: 'from-[#075985] to-[#38BDF8]',
    iconBg: 'bg-[#E0F2FE] text-[#075985] ring-[#0369A1]/25 dark:bg-sky-500/20 dark:text-sky-200 dark:ring-sky-400/30',
    dot: 'bg-[#0369A1]',
    glow: 'from-[#0EA5E9]/16',
  },
  cyan: {
    bar: 'from-[#0EA5E9] to-[#7DD3FC]',
    iconBg: 'bg-[#E0F2FE] text-[#0284C7] ring-[#38BDF8]/35 dark:bg-cyan-500/20 dark:text-cyan-300 dark:ring-cyan-400/30',
    dot: 'bg-[#0EA5E9]',
    glow: 'from-[#7DD3FC]/25',
  },
};

interface SkillCardProps {
  group: SkillGroup;
  index: number;
}

export function SkillCard({ group, index }: SkillCardProps) {
  const Icon = iconMap[group.icon];
  const style = accentStyles[group.accent];
  const isHalf = group.bentoSpan === 'half';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`bento-card bento-card-hover group flex h-full flex-col overflow-hidden rounded-3xl ${
        isHalf ? 'lg:col-span-6' : 'lg:col-span-3'
      }`}
    >
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className={`h-[2.5px] w-full bg-gradient-to-r ${style.bar} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Ambient corner hover glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br ${style.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ${style.iconBg}`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-mono-code chip-neutral rounded-full px-2.5 py-1 text-[10.5px] font-medium">
            {group.items.length} skills
          </span>
        </div>

        <h3 className="font-display text-lg font-extrabold leading-snug text-[var(--text-main)]">
          {group.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {group.subtitle}
        </p>

        {/* Zero invented proficiency percentages */}
        <ul
          className={`mt-6 grid gap-2 ${
            isHalf ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {group.items.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/85 px-3.5 py-2.5 text-sm font-medium text-[var(--text-main)] transition-colors duration-200 hover:border-[var(--border-glow)]"
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
                aria-hidden="true"
              />
              <span className="truncate">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
