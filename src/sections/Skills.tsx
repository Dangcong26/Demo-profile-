import { skillGroups } from '../data/skills';
import { SectionTitle } from '../components/SectionTitle';
import { SkillCard } from '../components/SkillCard';

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-20 h-96 w-96 rounded-full bg-[#38BDF8]/16 blur-[120px]"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="03 / Skills"
          title="Technical"
          highlight="Capabilities"
          description="Phân nhóm trực quan theo đúng 6 mảng cốt lõi — giữ nguyên toàn bộ kỹ năng thực tế, không tự thêm kỹ năng hoặc phần trăm trình độ."
        />

        {/* Balanced 6-Group Bento Matrix */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((group, idx) => (
            <SkillCard key={group.id} group={group} index={idx} />
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--text-secondary)]">
          * Dễ dàng chỉnh sửa danh sách kỹ năng tại{' '}
          <code className="font-mono-code chip-neutral rounded px-1.5 py-0.5">
            src/data/skills.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
