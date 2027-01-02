import { type MouseEvent, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useCanHover } from '../hooks/useCanHover';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  reverse?: boolean;
  onSelect: (project: ProjectItem, trigger: HTMLButtonElement | null) => void;
}

const accentByIndex = [
  {
    glow: 'from-[#38BDF8]/22 via-[#BAE6FD]/18 to-transparent',
    bar: 'from-[#0369A1] via-[#0EA5E9] to-[#7DD3FC]',
    num: 'text-[#0EA5E9]/22',
  },
  {
    glow: 'from-[#0EA5E9]/20 via-[#7DD3FC]/16 to-transparent',
    bar: 'from-[#075985] via-[#0284C7] to-[#38BDF8]',
    num: 'text-[#0284C7]/22',
  },
  {
    glow: 'from-[#7DD3FC]/24 via-[#38BDF8]/16 to-transparent',
    bar: 'from-[#0EA5E9] via-[#38BDF8] to-[#0369A1]',
    num: 'text-[#38BDF8]/28',
  },
];

export function ProjectCard({
  project,
  index,
  reverse = false,
  onSelect,
}: ProjectCardProps) {
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();
  const accent = accentByIndex[index % accentByIndex.length];
  const displayNumber = String(index + 1).padStart(2, '0');

  // Subtle 3D tilt (desktop pointer devices only, zero React re-renders!)
  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(ryRaw, { stiffness: 220, damping: 24 });

  const tiltEnabled = canHover && !prefersReduced;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!tiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rxRaw.set(-ny * 3.2);
    ryRaw.set(nx * 3.2);
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.56, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onPointerMove={handlePointerMove}
      onMouseLeave={handleMouseLeave}
      style={
        tiltEnabled
          ? {
              transformPerspective: 1200,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className="bento-card bento-card-hover border-glow-animated spotlight-surface group overflow-hidden rounded-3xl backdrop-blur-md"
    >
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r ${accent.bar} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Ambient corner glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${accent.glow} opacity-60 blur-[48px] transition-opacity duration-500 group-hover:opacity-100 ${
          reverse ? '-left-14' : '-right-14'
        }`}
      />

      <div className="relative z-10 grid items-stretch lg:grid-cols-12">
        {/* Visual Mockup Frame (7 cols, alternates left/right) */}
        <div
          className={`flex flex-col p-4 sm:p-6 lg:col-span-7 ${
            reverse ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <button
            type="button"
            onClick={(e) => onSelect(project, e.currentTarget)}
            aria-label={`Xem chi tiết dự án ${project.title}`}
            className="group/img relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0C1D33] text-left shadow-[0_22px_50px_-22px_rgba(2,132,199,0.28)] transition-colors duration-300 group-hover:border-[var(--border-glow)]"
          >
            <div className="flex items-center justify-between border-b border-sky-900/60 bg-[#081526] px-3.5 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-rose-400/75" />
                <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
              </div>
              <span className="font-mono-code text-[10.5px] text-sky-200/75">
                {project.id}
              </span>
              <span className="font-mono-code text-[10px] text-sky-300">
                {project.category}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070B18]/78 via-transparent to-transparent"
              />
              <span className="font-mono-code absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-[#070B18]/75 px-3 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-md">
                Illustration · {project.code}
              </span>
            </div>
          </button>
        </div>

        {/* Editorial Content Column (5 cols) */}
        <div
          className={`flex flex-col justify-between p-6 pt-2 sm:p-8 lg:col-span-5 lg:py-9 ${
            reverse ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
          }`}
        >
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="chip-accent font-mono-code rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                {project.code}
              </span>
              <span
                aria-hidden="true"
                className={`font-display text-4xl font-extrabold leading-none transition-transform duration-300 group-hover:-translate-y-0.5 ${accent.num}`}
              >
                {displayNumber}
              </span>
            </div>

            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-main)] transition-colors duration-200 group-hover:text-[var(--highlight-text)] sm:text-[1.85rem]">
              {project.title}
            </h3>

            <p className="mt-2 font-mono-code text-[11.5px] font-medium text-[var(--indigo-text)]">
              {project.domain}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
              {project.shortDescription}
            </p>

            {/* Tech badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-code rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--text-main)] transition-colors duration-200 group-hover:border-[#0EA5E9]/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.models && project.models.length > 0 && (
              <div className="mt-5 rounded-xl border border-[var(--badge-border)] bg-[var(--badge-bg)]/55 p-3.5">
                <p className="font-mono-code mb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--indigo-text)]">
                  Models Explored
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.models.map((model) => (
                    <span
                      key={model}
                      className="font-mono-code rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-main)] ring-1 ring-[var(--border)]"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Micro-interactions */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              onClick={(e) => onSelect(project, e.currentTarget)}
              className="btn-gradient group/btn inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <span>View Details</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </motion.button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--highlight)] hover:text-[var(--highlight-text)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Source Code</span>
              </a>
            ) : (
              <span
                title="GitHub: [TỰ ĐIỀN] trong src/data/projects.ts"
                className="inline-flex min-h-[44px] cursor-default items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] opacity-75"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Source: [TỰ ĐIỀN]</span>
              </span>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo của ${project.title}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--highlight)] hover:text-[var(--highlight-text)]"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
