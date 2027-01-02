import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { useCanHover } from '../hooks/useCanHover';

interface PhotoShowcaseCardProps {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  aspectClass?: string;
  objectPosition?: 'object-top' | 'object-center';
  enableParallax?: boolean;
  className?: string;
  delay?: number;
}

/**
 * Reusable animated photo showcase card for the White & Sky Blue portfolio:
 * - Masked curtain reveal on scroll (once)
 * - Optional scroll-linked vertical parallax inside the frame
 * - Subtle desktop 3D tilt + cursor spotlight (disabled on touch & reduced motion)
 * - Animated sky-blue border glow + smooth image zoom on hover
 * - Built-in click-to-zoom Lightbox modal (Esc / backdrop close)
 */
export function PhotoShowcaseCard({
  src,
  alt,
  caption,
  tag,
  aspectClass = 'aspect-[3/4]',
  objectPosition = 'object-top',
  enableParallax = false,
  className = '',
  delay = 0,
}: PhotoShowcaseCardProps) {
  const [open, setOpen] = useState(false);
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const interactive = canHover && !prefersReduced;

  // Desktop 3D tilt (zero React re-renders!)
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(ryRaw, { stiffness: 200, damping: 24 });

  // Scroll-linked inner parallax
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });
  const innerY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const innerScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rxRaw.set(-ny * 5);
    ryRaw.set(nx * 5);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <motion.div
        ref={wrapperRef}
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, y: 24, clipPath: 'inset(8% 0% 0% 0% round 24px)' }
        }
        whileInView={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 24px)' }
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMouseMove}
        onPointerMove={handlePointerMove}
        onMouseLeave={handleMouseLeave}
        style={
          interactive
            ? { transformPerspective: 1000, rotateX, rotateY }
            : undefined
        }
        className={`bento-card bento-card-hover border-glow-animated spotlight-surface group overflow-hidden rounded-3xl p-2 ${className}`}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Phóng to ảnh: ${caption}`}
          className={`relative block w-full overflow-hidden rounded-[18px] bg-[var(--bg-secondary)] text-left ${aspectClass}`}
        >
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            style={
              enableParallax && !prefersReduced
                ? { y: innerY, scale: innerScale }
                : undefined
            }
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${objectPosition}`}
          />

          {/* Subtle frosted gradient scrim for legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1F38]/76 via-[#0C1F38]/8 to-transparent transition-opacity duration-300 group-hover:from-[#0C1F38]/84"
          />

          {/* Corner sheen sweep on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
          />

          {/* Top Sky Tag */}
          <span className="font-mono-code absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-[#0C1F38]/62 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-sky-100 backdrop-blur-md">
            {tag}
          </span>

          {/* Expand Icon */}
          <span
            aria-hidden="true"
            className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0C1F38]/62 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
          >
            <Expand className="h-4 w-4" strokeWidth={1.8} />
          </span>

          {/* Bottom Caption */}
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
            <p className="font-display text-sm font-bold text-white drop-shadow-sm sm:text-base">
              {caption}
            </p>
          </div>
        </button>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={caption}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#08111F]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng ảnh"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#0284C7]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.figure
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-5xl flex-col items-center"
            >
              <img
                src={src}
                alt={alt}
                className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm font-medium text-sky-100">
                <span className="font-mono-code mr-2 text-sky-300">{tag}</span>
                {caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
