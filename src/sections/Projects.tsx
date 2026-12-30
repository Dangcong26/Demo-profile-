import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  projectCategories,
  projectsList,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projectsList
      : projectsList.filter((p) => p.category === activeCategory);

  const handleSelectProject = (project: ProjectItem, trigger: HTMLButtonElement | null) => {
    triggerRef.current = trigger;
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-[72px] sm:py-[104px]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="04 / Projects"
            title="Featured"
            highlight="Work"
            description="Những dự án tiêu biểu trong hành trình kết hợp Software Development, AI/NLP và Machine Learning. Nhấn vào từng thẻ để xem đầy đủ chi tiết."
          />

          {/* Isolated Filter Tabs */}
          <div
            role="tablist"
            aria-label="Lọc dự án theo lĩnh vực"
            className="isolate mb-10 inline-flex flex-wrap gap-1 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 lg:mb-12 lg:self-end"
          >
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="projects-tabpanel"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent-primary)]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Bento Grid: PROJECT 01 full-width when "All", 02 & 03 side-by-side */}
        <div
          id="projects-tabpanel"
          role="tabpanel"
          className="grid gap-6 lg:grid-cols-12"
        >
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              featured={idx === 0 && (activeCategory === 'All' || filtered.length === 1)}
              onSelect={handleSelectProject}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--text-muted)]">
          * Vai trò, liên kết GitHub, Live Demo và kết quả đánh giá đang để placeholder trung thực tại{' '}
          <code className="font-mono-code chip-neutral rounded px-1.5 py-0.5">
            src/data/projects.ts
          </code>{' '}
          để bạn tự cập nhật.
        </p>
      </div>

      <ProjectModal
        project={selectedProject}
        returnFocusRef={triggerRef}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
