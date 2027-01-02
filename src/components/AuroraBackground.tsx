import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Theme } from '../hooks/useTheme';

interface AuroraBackgroundProps {
  theme: Theme;
}

interface DustParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  r: number;
  alpha: number;
}

/**
 * Global layered Aurora background:
 * - GPU-composited animated blue/indigo/violet aurora ribbons (moderate blur)
 * - Subtle architectural masked grid
 * - Very light floating canvas particles (zero DOM node bloat)
 */
export function AuroraBackground({ theme }: AuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dots: DustParticle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      dots.length = 0;
      const count = width < 640 ? 18 : width < 1024 ? 26 : 36;
      for (let i = 0; i < count; i += 1) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -(Math.random() * 0.22 + 0.06),
          r: Math.random() * 1.4 + 0.6,
          alpha: Math.random() * 0.36 + 0.14,
        });
      }
    };

    const render = (step: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const color = theme === 'dark' ? '125, 211, 252' : '2, 132, 199';

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        if (step) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -10) {
            d.y = height + 10;
            d.x = Math.random() * width;
          }
          if (d.x < -10) d.x = width + 10;
          if (d.x > width + 10) d.x = -10;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${theme === 'dark' ? d.alpha : d.alpha * 0.55})`;
        ctx.fill();
      }
    };

    resize();
    seed();

    if (prefersReduced) {
      render(false);
    } else {
      const loop = () => {
        render(true);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      seed();
      if (prefersReduced) render(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [theme, prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top Animated Sky Aurora Ribbon */}
      <div
        className={`animate-aurora-1 absolute -top-[18%] left-[-10%] h-[34rem] w-[72vw] max-w-[980px] rounded-full blur-[64px] ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-[#0369A1]/28 via-[#0EA5E9]/22 to-[#38BDF8]/18'
            : 'bg-gradient-to-r from-[#BAE6FD]/55 via-[#E0F2FE]/65 to-[#7DD3FC]/40'
        }`}
      />

      {/* Secondary Drifting Radial Sky Glow */}
      <div
        className={`animate-aurora-2 absolute bottom-[-16%] right-[-10%] h-[32rem] w-[62vw] max-w-[860px] rounded-full blur-[68px] ${
          theme === 'dark'
            ? 'bg-gradient-to-tr from-[#0284C7]/20 via-[#0369A1]/18 to-[#38BDF8]/16'
            : 'bg-gradient-to-tr from-[#E0F2FE]/60 via-[#BAE6FD]/45 to-[#93C5FD]/30'
        }`}
      />

      {/* Subtle Masked Architectural Grid */}
      <div className="bg-grid-masked absolute inset-0 opacity-80" />

      {/* Featherlight Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
