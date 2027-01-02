import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';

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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  // Scroll-linked timeline rail fills smoothly as user scrolls through section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-10">
      {/* Background rail track */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-[var(--border)] sm:left-[15px]"
      />
      {/* Animated scroll-driven gradient fill rail */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReduced
            ? { scaleY: 1, transformOrigin: 'top' }
            : { scaleY: railScaleY, transformOrigin: 'top' }
        }
        className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#0369A1] via-[#0EA5E9] to-[#7DD3FC] sm:left-[15px]"
      />

      <div className="space-y-6">
        {items.map((item, idx) => (
          <div key={item.id} className="relative">
            {/* Glowing milestone node */}
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.4, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="absolute -left-[24px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-main)] ring-2 ring-[#0284C7] sm:-left-[32px]"
            >
              <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#0EA5E9]" />
            </motion.span>

            <SpotlightCard
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              delay={idx * 0.06}
              className="rounded-3xl p-6 backdrop-blur-md sm:p-7"
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="chip-accent inline-flex items-center gap-2 rounded-full px-3 py-1">
                    {item.icon && <span aria-hidden="true">{item.icon}</span>}
                    <span className="font-mono-code text-xs font-semibold">
                      {item.badge}
                    </span>
                  </div>
                  <span className="font-mono-code text-xs font-medium text-[var(--text-secondary)]">
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-xl font-extrabold text-[var(--text-main)] sm:text-2xl">
                  {item.title}
                </h3>

                {item.subtitle && (
                  <p className="mt-1 text-sm font-semibold text-[var(--indigo-text)]">
                    {item.subtitle}
                  </p>
                )}

                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                  {item.description}
                </p>

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] dark:bg-[#38BDF8]"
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
                        className="font-mono-code rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-main)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}
