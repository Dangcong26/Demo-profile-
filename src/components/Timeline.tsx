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
    <div className="relative pl-6 sm:pl-9">
      {/* Vertical gradient line */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[var(--accent-blue)] via-[var(--accent-cyan)] to-[var(--accent-purple)] opacity-55 sm:left-[15px]"
      />

      <div className="space-y-8">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Node dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[20px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-primary)] ring-2 ring-[var(--accent-cyan)] sm:-left-[28px]"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-cyan)]" />
            </span>

            <article className="surface-glass rounded-2xl p-6 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-blue)]/10 px-3 py-1">
                  {item.icon && <span className="text-[var(--accent-cyan)]">{item.icon}</span>}
                  <span className="font-mono-code text-xs font-semibold text-[var(--accent-cyan)]">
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

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                {item.description}
              </p>

              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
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
                      className="font-mono-code rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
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
