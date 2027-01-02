import { type PointerEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useCanHover } from '../hooks/useCanHover';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  initial?: { opacity?: number; y?: number; scale?: number };
  whileInView?: { opacity?: number; y?: number; scale?: number };
  delay?: number;
  animatedBorder?: boolean;
}

/**
 * Reusable card with zero-rerender CSS cursor spotlight on desktop.
 * Updates --spot-x / --spot-y directly on the DOM node (no React state churn).
 */
export function SpotlightCard({
  children,
  className = '',
  initial = { opacity: 0, y: 20 },
  whileInView = { opacity: 1, y: 0 },
  delay = 0,
  animatedBorder = false,
}: SpotlightCardProps) {
  const canHover = useCanHover();

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      className={`bento-card bento-card-hover spotlight-surface ${
        animatedBorder ? 'border-glow-animated' : ''
      } ${className}`}
    >
      {children}
    </motion.article>
  );
}
