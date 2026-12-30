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

const accentIconStyle: Record<SkillAccent, string> = {
  blue: 'text-[var(--accent-blue)]',
  cyan: 'text-[var(--accent-cyan)]',
  indigo: 'text-[var(--accent-indigo)]',
  slate: 'text-[var(--text-secondary)]',
};

const accentDotStyle: Record<SkillAccent, string> = {
  blue: 'bg-[var(--accent-blue)]',
  cyan: 'bg-[var(--accent-cyan)]',
  indigo: 'bg-[var(--accent-indigo)]',
  slate: 'bg-[var(--text-muted)]',
};

interface SkillCardProps {
  group: SkillGroup;
  index: number;
}

export function SkillCard({ group, index }: SkillCardProps) {
  const Icon = iconMap[group.icon];
  const isHalf = group.bentoSpan === 'half';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`surface-card surface-card-interactive flex h-full flex-col rounded-[20px] p-6 ${
        isHalf ? 'lg:col-span-6' : 'lg:col-span-3'
      }`}
    >
      <div className="mb-5 flex items-start gap-3.5">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] ${accentIconStyle[group.accent]}`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
            {group.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            {group.subtitle}
          </p>
        </div>
      </div>

      {/* Zero invented percentages — clean semantic skill chips */}
      <ul
        className={`mt-auto grid gap-2 ${
          isHalf ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {group.items.map((item) => (
          <li
            key={item.name}
            className="chip-neutral flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentDotStyle[group.accent]}`}
              aria-hidden="true"
            />
            <span className="truncate">{item.name}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
