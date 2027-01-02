import { type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useCanHover } from '../hooks/useCanHover';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Subtle magnetic button interaction on desktop pointer devices only.
 * Automatically disables on touch screens and under prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  strength = 0.24,
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();
  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, { stiffness: 280, damping: 20, mass: 0.4 });
  const y = useSpring(yRaw, { stiffness: 280, damping: 20, mass: 0.4 });

  const active = canHover && !prefersReduced && !disabled;

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    xRaw.set(offsetX * strength);
    yRaw.set(offsetY * strength);
  };

  const reset = () => {
    xRaw.set(0);
    yRaw.set(0);
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.97 }}
      style={active ? { x, y } : undefined}
      className={className}
    >
      {children}
    </motion.button>
  );
}
