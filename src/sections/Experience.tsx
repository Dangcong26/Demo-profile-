import { Briefcase, FlaskConical, FolderGit2, Users } from 'lucide-react';
import { experienceList, type ExperienceItem } from '../data/experience';
import { SectionTitle } from '../components/SectionTitle';
import { Timeline, type TimelineEntry } from '../components/Timeline';

const categoryIcon = (category: ExperienceItem['category']) => {
  switch (category) {
    case 'Academic Projects':
      return <FolderGit2 className="h-3.5 w-3.5" />;
    case 'Teamwork Experience':
      return <Users className="h-3.5 w-3.5" />;
    case 'Software Development Practice':
      return <Briefcase className="h-3.5 w-3.5" />;
    case 'Research & Experimentation':
      return <FlaskConical className="h-3.5 w-3.5" />;
  }
};

export function Experience() {
  const entries: TimelineEntry[] = experienceList.map((exp) => ({
    id: exp.id,
    badge: exp.category,
    period: exp.period,
    title: exp.title,
    subtitle: `Vai trò: ${exp.role}`,
    description: exp.description,
    bullets: exp.highlights,
    icon: categoryIcon(exp.category),
  }));

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="05 / Experience"
          title="Practice &"
          highlight="Experience"
          description="Tập trung vào kinh nghiệm dự án học thuật, làm việc nhóm, thực hành phát triển phần mềm và nghiên cứu thử nghiệm AI/ML."
        />

        <Timeline items={entries} />

        <p className="mt-6 pl-6 text-xs text-[var(--text-muted)] sm:pl-9">
          * Các mốc có nhãn <span className="font-mono-code">[TỰ ĐIỀN]</span> có thể chỉnh sửa trực tiếp tại{' '}
          <code className="font-mono-code rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[var(--text-secondary)]">
            src/data/experience.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
