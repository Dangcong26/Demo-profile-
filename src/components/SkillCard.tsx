import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import type { SkillAccent, SkillGroup } from '../data/skills';
import { SpotlightCard } from './SpotlightCard';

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
  { bar: string; iconBg: string; dot: string }
> = {
  indigo: {
    bar: 'from-[#0369A1] to-[#0EA5E9]',
    iconBg: 'bg-[#E0F2FE] text-[#0369A1] ring-[#0284C7]/25 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-sky-400/30',
    dot: 'bg-[#0284C7]',
  },
  violet: {
    bar: 'from-[#075985] to-[#38BDF8]',
    iconBg: 'bg-[#E0F2FE] text-[#075985] ring-[#0369A1]/25 dark:bg-sky-500/20 dark:text-sky-200 dark:ring-sky-400/30',
    dot: 'bg-[#0369A1]',
  },
  cyan: {
    bar: 'from-[#0EA5E9] to-[#7DD3FC]',
    iconBg: 'bg-[#E0F2FE] text-[#0284C7] ring-[#38BDF8]/35 dark:bg-cyan-500/20 dark:text-cyan-300 dark:ring-cyan-400/30',
    dot: 'bg-[#0EA5E9]',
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
    <SpotlightCard
      delay={index * 0.06}
      className={`group flex h-full flex-col rounded-3xl backdrop-blur-md ${
        isHalf ? 'lg:col-span-6' : 'lg:col-span-3'
      }`}
    >
      {/* Top accent bar */}
      <div
        aria-hidden="true"
        className={`h-[2.5px] w-full bg-gradient-to-r ${style.bar} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 ${style.iconBg}`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-mono-code chip-neutral rounded-full px-2.5 py-1 text-[10.5px] font-medium">
            {group.items.length} skills
          </span>
        </div>

        <h3 className="font-display text-lg font-extrabold leading-snug text-[var(--text-main)] transition-colors duration-200 group-hover:text-[var(--highlight-text)]">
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
              className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/85 px-3.5 py-2.5 text-sm font-medium text-[var(--text-main)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-glow)]"
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125 ${style.dot}`}
                aria-hidden="true"
              />
              <span className="truncate">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}
