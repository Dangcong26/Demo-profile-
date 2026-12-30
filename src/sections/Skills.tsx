import { skillGroups } from '../data/skills';
import { SectionTitle } from '../components/SectionTitle';
import { SkillCard } from '../components/SkillCard';

export function Skills() {
  return (
    <section id="skills" className="relative py-[72px] sm:py-[104px]">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="03 / Skills"
          title="Technical"
          highlight="Stack"
          description="Sáu nhóm kỹ năng hiện có gồm ngôn ngữ lập trình, frontend, backend, database, AI/ML và công cụ làm việc — giữ nguyên dữ liệu thực tế và không tự đặt phần trăm."
        />

        {/* Balanced 6-card Bento Grid: Row 1 (6+6) | Row 2 (3+3+3+3) */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((group, idx) => (
            <SkillCard key={group.id} group={group} index={idx} />
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--text-muted)]">
          * Dễ dàng thêm hoặc chỉnh sửa từng kỹ năng trong{' '}
          <code className="font-mono-code chip-neutral rounded px-1.5 py-0.5">
            src/data/skills.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
