import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Globe, Wrench } from 'lucide-react';
import type { SkillGroup } from '../data/skills';

const iconMap = {
  code: Code2,
  globe: Globe,
  brain: BrainCircuit,
  wrench: Wrench,
};

const accentMap: Record<
  SkillGroup['accent'],
  { badge: string; dot: string; borderHover: string; glow: string }
> = {
  blue: {
    badge: 'from-blue-500/20 to-blue-400/5 text-blue-400 border-blue-400/25',
    dot: 'bg-blue-400',
    borderHover: 'hover:border-blue-400/45',
    glow: 'from-blue-500/10',
  },
  cyan: {
    badge: 'from-cyan-500/20 to-cyan-400/5 text-cyan-400 border-cyan-400/25',
    dot: 'bg-cyan-400',
    borderHover: 'hover:border-cyan-400/45',
    glow: 'from-cyan-500/10',
  },
  purple: {
    badge: 'from-purple-500/20 to-purple-400/5 text-purple-400 border-purple-400/25',
    dot: 'bg-purple-400',
    borderHover: 'hover:border-purple-400/45',
    glow: 'from-purple-500/10',
  },
  indigo: {
    badge: 'from-indigo-500/20 to-blue-400/5 text-indigo-400 border-indigo-400/25',
    dot: 'bg-indigo-400',
    borderHover: 'hover:border-indigo-400/45',
    glow: 'from-indigo-500/10',
  },
};

interface SkillCardProps {
  group: SkillGroup;
  index: number;
}

export function SkillCard({ group, index }: SkillCardProps) {
  const Icon = iconMap[group.icon];
  const accent = accentMap[group.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className={`surface-glass group relative overflow-hidden rounded-2xl p-6 transition-colors duration-300 ${accent.borderHover}`}
    >
      {/* Subtle corner glow on hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10">
        <div className="mb-5 flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${accent.badge}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {group.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              {group.subtitle}
            </p>
          </div>
        </div>

        {/* Clean skill chips — no invented proficiency percentages */}
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {group.items.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
              <span className="truncate">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
