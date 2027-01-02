import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { galleryPhotos } from '../data/gallery';
import { SectionTitle } from '../components/SectionTitle';
import { Timeline, type TimelineEntry } from '../components/Timeline';
import { PhotoShowcaseCard } from '../components/PhotoShowcaseCard';

export function Education() {
  const graduationPhoto = galleryPhotos[2]; // Photo 03: graduation gown portrait

  const entries: TimelineEntry[] = educationList.map((edu) => ({
    id: edu.id,
    badge: `${edu.cohort} · ${edu.status}`,
    period: edu.period,
    title: edu.school,
    subtitle: `${edu.major} — ${edu.faculty} (${edu.degree})`,
    description: edu.description,
    icon: <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />,
    tags: edu.coursework,
    bullets: edu.achievements.length > 0 ? edu.achievements : undefined,
  }));

  return (
    <section
      id="education"
      className="relative border-y border-[var(--border)] bg-[var(--bg-secondary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="02 / Education"
          title="Academic"
          highlight="Journey"
          description="Nền tảng kiến thức chuyên môn về Khoa học máy tính và Công nghệ thông tin đang được xây dựng và trau dồi."
        />

        {/* Editorial Split: Timeline (7 cols) + Graduation Portrait Card (5 cols) */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Timeline items={entries} />
            <p className="mt-6 pl-7 text-xs text-[var(--text-secondary)] sm:pl-10">
              * Bạn có thể cập nhật thời gian học hoặc thêm thành tích học tập tại{' '}
              <code className="font-mono-code chip-neutral rounded px-1.5 py-0.5">
                src/data/education.ts
              </code>
              .
            </p>
          </div>

          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <PhotoShowcaseCard
              src={graduationPhoto.src}
              alt={graduationPhoto.alt}
              caption={graduationPhoto.caption}
              tag="Memory · 03"
              aspectClass="aspect-[3/4]"
              objectPosition="object-top"
              enableParallax
              delay={0.12}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
