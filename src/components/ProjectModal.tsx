import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  ListChecks,
  Target,
  UserCheck,
  Workflow,
  X,
  AlertCircle,
  BarChart3,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02050f]/80 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-solid)] shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết dự án"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050816]/80 text-white backdrop-blur-md transition-colors hover:bg-[var(--accent-blue)]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto">
              {/* Hero banner */}
              <div className="relative aspect-[16/7] min-h-[200px] w-full overflow-hidden bg-[#070d1f]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[var(--bg-solid)] via-[var(--bg-solid)]/35 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 sm:left-8 sm:right-8">
                  <span className="font-mono-code inline-block rounded-full border border-cyan-400/35 bg-[#050816]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-cyan-300 backdrop-blur-md">
                    {project.code} · {project.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{project.domain}</p>
                </div>
              </div>

              {/* Detail grid */}
              <div className="space-y-7 p-6 sm:p-8">
                {/* Actions Row */}
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-cyan)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)]">
                      <Github className="h-4 w-4" />
                      <span>GitHub: [TỰ ĐIỀN]</span>
                    </span>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)]">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo: [TỰ ĐIỀN]</span>
                    </span>
                  )}
                </div>

                {/* Overview & Problem Statement */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-5">
                    <h4 className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-cyan)]">
                      <Layers className="h-4 w-4" />
                      Project Overview
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.details.overview}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-5">
                    <h4 className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-purple)]">
                      <AlertCircle className="h-4 w-4" />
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
                    <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <Target className="h-4 w-4 text-[var(--accent-blue)]" />
                      Objectives
                    </h4>
                    <ul className="space-y-2">
                      {project.details.objectives.map((obj) => (
                        <li
                          key={obj}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <ListChecks className="h-4 w-4 text-[var(--accent-cyan)]" />
                      Main Features
                    </h4>
                    <ul className="space-y-2">
                      {project.details.mainFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-blue)]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech & Models */}
                <div>
                  <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="font-mono-code rounded-lg border border-[var(--border-strong)] bg-[var(--accent-blue)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {project.models && project.models.length > 0 && (
                    <div className="mt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Mô hình Machine Learning thử nghiệm
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.models.map((m) => (
                          <span
                            key={m}
                            className="font-mono-code rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Implementation Process */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    <Workflow className="h-4 w-4 text-[var(--accent-purple)]" />
                    Implementation Process
                  </h4>
                  <ol className="space-y-2.5">
                    {project.details.implementationProcess.map((step, i) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-3.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span className="font-mono-code flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-cyan)] text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Responsibilities & Results */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-5">
                    <h4 className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <UserCheck className="h-4 w-4 text-[var(--accent-cyan)]" />
                      My Responsibilities
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.details.responsibilities}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-5">
                    <h4 className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                      <BarChart3 className="h-4 w-4 text-[var(--accent-blue)]" />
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
