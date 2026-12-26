import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { achievementCategories, achievementsList } from '../data/experience';
import { SectionTitle } from '../components/SectionTitle';

const iconMap = {
  award: Award,
  trophy: Trophy,
  graduation: GraduationCap,
  sparkles: Sparkles,
  book: BookOpen,
};

export function Achievements() {
  const hasItems = achievementsList.length > 0;

  return (
    <section
      id="achievements"
      className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="06 / Achievements"
          title="Certificates &"
          highlight="Milestones"
          description="Khu vực lưu giữ chứng chỉ, giải thưởng, thành tích học tập, cuộc thi và các khóa học trực tuyến."
        />

        {hasItems ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievementsList.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="surface-glass flex flex-col rounded-2xl p-6"
              >
                <span className="font-mono-code text-xs font-semibold text-[var(--accent-cyan)]">
                  {item.category}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {item.issuer} · {item.date}
                </p>
                <p className="mt-3 flex-1 text-sm text-[var(--text-secondary)]">
                  {item.description}
                </p>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-cyan)] hover:underline"
                  >
                    <span>Xem chứng nhận</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="surface-glass rounded-3xl border border-dashed border-[var(--border-strong)] p-8 text-center sm:p-10"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[var(--accent-blue)]/15 via-[var(--accent-cyan)]/15 to-[var(--accent-purple)]/15 text-[var(--accent-cyan)]">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Đang cập nhật thành tựu &amp; chứng chỉ
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Khu vực này được thiết kế sẵn và tuyệt đối không tự tạo thành tích giả. Bạn có thể
              thêm dữ liệu thực tế vào mảng{' '}
              <code className="font-mono-code rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 text-[var(--accent-cyan)]">
                achievementsList
              </code>{' '}
              trong <code className="font-mono-code">src/data/experience.ts</code>.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {achievementCategories.map((cat) => {
                const Icon = iconMap[cat.icon];
                return (
                  <div
                    key={cat.key}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3 py-4"
                  >
                    <Icon className="h-5 w-5 text-[var(--accent-cyan)]" />
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      {cat.label}
                    </span>
                    <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                      [TỰ ĐIỀN]
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
