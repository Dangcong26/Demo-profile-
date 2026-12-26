import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { SectionTitle } from '../components/SectionTitle';
import { Timeline, type TimelineEntry } from '../components/Timeline';

export function Education() {
  const entries: TimelineEntry[] = educationList.map((edu) => ({
    id: edu.id,
    badge: `${edu.cohort} · ${edu.status}`,
    period: edu.period,
    title: edu.school,
    subtitle: `${edu.major} — ${edu.faculty} (${edu.degree})`,
    description: edu.description,
    icon: <GraduationCap className="h-3.5 w-3.5" />,
    tags: edu.coursework,
    bullets: edu.achievements.length > 0 ? edu.achievements : undefined,
  }));

  return (
    <section
      id="education"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="02 / Education"
          title="Academic"
          highlight="Journey"
          description="Nền tảng kiến thức chuyên môn về Khoa học máy tính và Công nghệ thông tin đang được xây dựng và trau dồi."
        />

        <Timeline items={entries} />

        <p className="mt-6 pl-6 text-xs text-[var(--text-muted)] sm:pl-9">
          * Bạn có thể cập nhật thời gian học hoặc thêm thành tích học tập tại{' '}
          <code className="font-mono-code rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[var(--text-secondary)]">
            src/data/education.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
