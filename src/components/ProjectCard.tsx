import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 5.5,
      rotateY: x * 5.5,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: prefersReduced
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="surface-glass group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
    >
      {/* Illustration */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#070d1f] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-cyan)]"
        aria-label={`Xem chi tiết dự án ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050816]/85 via-[#050816]/20 to-transparent"
        />
        <span className="font-mono-code absolute left-4 top-4 rounded-full border border-cyan-300/30 bg-[#050816]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-cyan-300 backdrop-blur-md">
          {project.code}
        </span>
        <span className="absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-md">
          {project.category}
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)]">
          {project.title}
        </h3>

        <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
          {project.domain}
        </p>

        <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>

        {/* Tech stack tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-code rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-2.5 py-1 text-[11.5px] font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer action */}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
          <span className="text-xs text-[var(--text-muted)]">
            Vai trò: <span className="font-medium text-[var(--text-secondary)]">{project.role}</span>
          </span>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-cyan)] transition-all hover:gap-2.5 focus:outline-none focus-visible:underline"
          >
            <span>Chi tiết</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
