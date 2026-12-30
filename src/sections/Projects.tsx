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
      className="relative border-y border-[var(--border)] bg-[var(--bg-secondary)]/55 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-20 h-96 w-96 rounded-full bg-[#38BDF8]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-24 h-80 w-80 rounded-full bg-[#0EA5E9]/14 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="04 / Project Showcase"
            title="Selected"
            highlight="Projects"
            description="Trình bày xen kẽ từng dự án nổi bật với minh họa khung cửa sổ, tech badges và modal chi tiết 10 mục. Không tự tạo số liệu kết quả."
          />

          {/* Segmented filter control */}
          <div
            role="tablist"
            aria-label="Lọc dự án theo lĩnh vực"
            className="isolate mb-10 inline-flex flex-wrap gap-1 self-start rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-1.5 lg:mb-14 lg:self-end"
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
                  className={`relative min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#075985] to-[#0284C7]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Showcase List */}
        <div id="projects-tabpanel" role="tabpanel" className="space-y-8">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              reverse={idx % 2 === 1}
              onSelect={handleSelectProject}
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-[var(--text-secondary)]">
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
