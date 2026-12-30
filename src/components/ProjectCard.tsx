import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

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
    glow: 'from-[#7DD3FC]/25 via-[#38BDF8]/15 to-transparent',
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
  const accent = accentByIndex[index % accentByIndex.length];
  const displayNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="bento-card bento-card-hover group overflow-hidden rounded-3xl"
    >
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r ${accent.bar} opacity-80`}
      />

      {/* Ambient background tint */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 h-64 w-64 rounded-full bg-gradient-to-br ${accent.glow} blur-3xl ${
          reverse ? '-left-16' : '-right-16'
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
            className="group/img relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0C1D33] text-left shadow-[0_20px_48px_-20px_rgba(2,132,199,0.28)]"
          >
            {/* Subtle app-window chrome bar */}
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
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D1B]/72 via-transparent to-transparent"
              />
              <span className="font-mono-code absolute bottom-3.5 left-4 rounded-full border border-white/15 bg-[#090D1B]/75 px-3 py-1 text-[11px] font-medium text-slate-100 backdrop-blur-md">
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
                className={`font-display text-4xl font-extrabold leading-none ${accent.num}`}
              >
                {displayNumber}
              </span>
            </div>

            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-main)] transition-colors group-hover:text-[var(--highlight-text)] sm:text-[1.85rem]">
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
                  className="font-mono-code rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--text-main)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* ML models highlight strip (when applicable) */}
            {project.models && project.models.length > 0 && (
              <div className="mt-5 rounded-xl border border-[var(--badge-border)] bg-[var(--badge-bg)]/55 p-3.5">
                <p className="font-mono-code mb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--sky-deep)]">
                  Models Explored
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.models.map((model) => (
                    <span
                      key={model}
                      className="font-mono-code rounded-md bg-[var(--bg-card)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-main)] ring-1 ring-[var(--border)]"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
            <button
              type="button"
              onClick={(e) => onSelect(project, e.currentTarget)}
              className="btn-gradient inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </button>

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
