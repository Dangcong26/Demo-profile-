import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export interface TimelineEntry {
  id: string;
  badge: string;
  period: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  bullets?: string[];
  icon?: ReactNode;
}

interface TimelineProps {
  items: TimelineEntry[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative pl-7 sm:pl-10">
      {/* Vertical hairline connector */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-cyan)] to-[var(--accent-indigo)] opacity-55 sm:left-[15px]"
      />

      <div className="space-y-6">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Node dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[24px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-canvas)] ring-2 ring-[var(--accent-cyan)] sm:-left-[32px]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
            </span>

            <article className="surface-card surface-card-interactive rounded-[20px] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="chip-accent inline-flex items-center gap-2 rounded-full px-3 py-1">
                  {item.icon && <span aria-hidden="true">{item.icon}</span>}
                  <span className="font-mono-code text-xs font-semibold">
                    {item.badge}
                  </span>
                </div>
                <span className="font-mono-code text-xs font-medium text-[var(--text-muted)]">
                  {item.period}
                </span>
              </div>

              <h3 className="font-display mt-4 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {item.title}
              </h3>

              {item.subtitle && (
                <p className="mt-1 text-sm font-medium text-[var(--accent-cyan)]">
                  {item.subtitle}
                </p>
              )}

              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                {item.description}
              </p>

              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.tags && item.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code chip-neutral rounded-lg px-3 py-1 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
