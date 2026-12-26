import { skillGroups } from '../data/skills';
import { SectionTitle } from '../components/SectionTitle';
import { SkillCard } from '../components/SkillCard';

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="03 / Skills"
          title="Technical"
          highlight="Stack"
          description="Tổng hợp ngôn ngữ, công nghệ phát triển web, nền tảng AI/Machine Learning và công cụ làm việc — không tự đặt phần trăm kỹ năng."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <SkillCard key={group.id} group={group} index={idx} />
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--text-muted)]">
          * Dễ dàng thêm hoặc chỉnh sửa từng kỹ năng trong{' '}
          <code className="font-mono-code rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[var(--text-secondary)]">
            src/data/skills.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
