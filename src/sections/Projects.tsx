import { useState } from 'react';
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

  const filtered =
    activeCategory === 'All'
      ? projectsList
      : projectsList.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="04 / Projects"
            title="Featured"
            highlight="Work"
            description="Những dự án tiêu biểu trong hành trình kết hợp Software Development, AI/NLP và Machine Learning. Nhấn vào từng thẻ để xem đầy đủ chi tiết."
          />

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Lọc dự án theo lĩnh vực"
            className="mb-10 inline-flex flex-wrap gap-1.5 self-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5 backdrop-blur-md lg:mb-14 lg:self-end"
          >
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-cyan)]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--text-muted)]">
          * Vai trò, liên kết GitHub, Live Demo và kết quả đánh giá đang để placeholder trung thực tại{' '}
          <code className="font-mono-code rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[var(--text-secondary)]">
            src/data/projects.ts
          </code>{' '}
          để bạn tự cập nhật.
        </p>
      </div>

      {/* Modal Detail */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
