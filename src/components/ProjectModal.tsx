import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  ListChecks,
  Target,
  UserCheck,
  Workflow,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, returnFocusRef, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on open
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trap within modal dialog
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      // Restore keyboard focus to triggering element
      returnFocusRef.current?.focus();
    };
  }, [project, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-overlay)] p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-modal)]"
          >
            {/* Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết dự án"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#070b14]/85 text-white backdrop-blur-md transition-colors hover:bg-[var(--accent-primary)]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="overflow-y-auto">
              {/* Hero banner */}
              <div className="relative aspect-[16/7] min-h-[200px] w-full overflow-hidden bg-[#070b14]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070b14]/92 via-[#070b14]/40 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 sm:left-8 sm:right-8">
                  <span className="font-mono-code inline-block rounded-full border border-sky-400/35 bg-[#070b14]/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-300 backdrop-blur-md">
                    {project.code} · {project.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-200">{project.domain}</p>
                </div>
              </div>

              {/* Detail Body */}
              <div className="space-y-7 p-6 sm:p-8">
                {/* Repo / Demo links */}
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-primary-hover)]"
                    >
                      <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]">
                      <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>GitHub: [TỰ ĐIỀN]</span>
                    </span>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-control)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                    >
                      <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]">
                      <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Live Demo: [TỰ ĐIỀN]</span>
                    </span>
                  )}
                </div>

                {/* Overview & Problem Statement */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
                    <h4 className="mb-2.5 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--accent-cyan)]">
                      <Layers className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      Project Overview
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.details.overview}
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
                    <h4 className="mb-2.5 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--accent-indigo)]">
                      <AlertCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      Problem Statement
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.details.problemStatement}
                    </p>
                  </div>
                </div>

                {/* Objectives & Main Features */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <Target className="h-4 w-4 text-[var(--accent-blue)]" strokeWidth={1.75} aria-hidden="true" />
                      Objectives
                    </h4>
                    <ul className="space-y-2">
                      {project.details.objectives.map((obj) => (
                        <li
                          key={obj}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" strokeWidth={1.75} aria-hidden="true" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <ListChecks className="h-4 w-4 text-[var(--accent-cyan)]" strokeWidth={1.75} aria-hidden="true" />
                      Main Features
                    </h4>
                    <ul className="space-y-2">
                      {project.details.mainFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-blue)]" strokeWidth={1.75} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technologies & Models */}
                <div>
                  <h4 className="mb-3 font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code chip-accent rounded-lg px-3 py-1.5 text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.models && project.models.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Mô hình Machine Learning thử nghiệm
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.models.map((model) => (
                          <span
                            key={model}
                            className="font-mono-code chip-neutral rounded-lg px-3 py-1 text-xs font-medium"
                          >
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Implementation Process */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    <Workflow className="h-4 w-4 text-[var(--accent-indigo)]" strokeWidth={1.75} aria-hidden="true" />
                    Implementation Process
                  </h4>
                  <ol className="space-y-2.5">
                    {project.details.implementationProcess.map((step, i) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span className="font-mono-code flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-primary)] text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Responsibilities & Results */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
                    <h4 className="mb-2 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <UserCheck className="h-4 w-4 text-[var(--accent-cyan)]" strokeWidth={1.75} aria-hidden="true" />
                      My Responsibilities
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.details.responsibilities}
                    </p>
                  </div>

                  <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
                    <h4 className="mb-2 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <BarChart3 className="h-4 w-4 text-[var(--accent-blue)]" strokeWidth={1.75} aria-hidden="true" />
                      Results
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.details.results}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
