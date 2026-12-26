import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Theme } from '../hooks/useTheme';

interface Props {
  theme: Theme;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function ParticleBackground({ theme }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    const maxDistance = 128;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      const count = width < 640 ? 22 : width < 1024 ? 34 : 46;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          radius: Math.random() * 1.6 + 0.9,
          alpha: Math.random() * 0.45 + 0.25,
        });
      }
    };

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const dotColor = theme === 'dark' ? '56, 189, 248' : '37, 99, 235';
      const lineColor = theme === 'dark' ? '96, 165, 250' : '37, 99, 235';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (move) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotColor}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * (theme === 'dark' ? 0.16 : 0.11);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    resize();
    seedParticles();

    if (prefersReduced) {
      draw(false);
    } else {
      const loop = () => {
        draw(true);
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      seedParticles();
      if (prefersReduced) draw(false);
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
    };
  }, [theme, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
