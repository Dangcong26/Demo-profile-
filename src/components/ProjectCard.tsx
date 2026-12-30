import { type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  featured?: boolean;
  onSelect: (project: ProjectItem, trigger: HTMLButtonElement | null) => void;
}

export function ProjectCard({
  project,
  index,
  featured = false,
  onSelect,
}: ProjectCardProps) {
  const prefersReduced = useReducedMotion();

  // Smooth tilt via MotionValue (zero React re-renders per mousemove!)
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(ryRaw, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced || featured) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rxRaw.set(-y * 4);
    ryRaw.set(x * 4);
  };

  const resetTilt = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={
        prefersReduced || featured
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
      }
      className={`surface-card surface-card-interactive group flex h-full overflow-hidden rounded-[20px] ${
        featured
          ? 'flex-col lg:col-span-12 lg:grid lg:grid-cols-12'
          : 'flex-col lg:col-span-6'
      }`}
    >
      {/* Illustration */}
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        className={`relative block overflow-hidden bg-[#070b14] text-left focus-visible:outline-offset-[-3px] ${
          featured
            ? 'aspect-[16/10] w-full lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[340px]'
            : 'aspect-[16/10] w-full'
        }`}
        aria-label={`Xem chi tiết dự án ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070b14]/88 via-[#070b14]/20 to-transparent"
        />
        <span className="font-mono-code absolute left-4 top-4 rounded-full border border-sky-400/35 bg-[#070b14]/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-300 backdrop-blur-md">
          {featured ? `FEATURED · ${project.code}` : project.code}
        </span>
        <span className="absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-[#070b14]/75 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-md">
          {project.category}
        </span>
      </button>

      {/* Body */}
      <div
        className={`flex flex-1 flex-col p-6 sm:p-7 ${
          featured ? 'justify-between lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
          <h3
            className={`font-display font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)] ${
              featured ? 'text-2xl sm:text-[1.7rem]' : 'text-xl'
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
            {project.domain}
          </p>

          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
            {project.shortDescription}
          </p>

          {/* Tech stack tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-code chip-neutral rounded-lg px-2.5 py-1 text-[11.5px] font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer links + action */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository của ${project.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : (
              <span
                title="GitHub: [TỰ ĐIỀN] trong src/data/projects.ts"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-dashed border-[var(--border-subtle)] text-[var(--text-muted)] opacity-60"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo của ${project.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan)]"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : (
              <span
                title="Live Demo: [TỰ ĐIỀN] trong src/data/projects.ts"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-dashed border-[var(--border-subtle)] text-[var(--text-muted)] opacity-60"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
            )}

            <span className="ml-1 text-xs text-[var(--text-muted)]">
              {project.role}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => onSelect(project, e.currentTarget)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[var(--accent-cyan)] transition-all hover:gap-2.5"
          >
            <span>Chi tiết</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
