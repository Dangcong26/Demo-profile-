import { motion } from 'framer-motion';
import {
  Compass,
  HeartHandshake,
  Rocket,
  Sparkles,
  User,
} from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { interestsList } from '../data/experience';
import { SectionTitle } from '../components/SectionTitle';
import aboutIllustration from '../assets/about-illustration.jpg';

export function About() {
  const age = calculateAge(personalInfo.birthISO);

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg-secondary)]/55 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#38BDF8]/18 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="01 / About Me"
          title="Engineering Mindset &"
          highlight="Direction"
          description="Trình bày gọn gàng theo bố cục Bento Grid về xuất phát điểm, phong cách làm việc và mục tiêu phát triển."
        />

        {/* Premium Asymmetric 12-Col Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Tile 1: Main Story & Direction (7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="bento-card bento-card-hover flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-[#38BDF8]/22 via-[#BAE6FD]/20 to-transparent blur-3xl"
            />
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3.5">
                <span className="chip-accent flex h-11 w-11 items-center justify-center rounded-xl">
                  <User className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-main)]">
                    Personal Introduction
                  </h3>
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    {personalInfo.major} · {personalInfo.cohort}
                  </p>
                </div>
              </div>

              <p className="font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-main)] sm:text-[1.7rem]">
                Xây dựng sản phẩm{' '}
                <span className="text-gradient">Software Engineering</span> chỉn chu
                và khám phá chiều sâu của{' '}
                <span className="text-[var(--highlight-text)]">AI / Machine Learning</span>.
              </p>

              <div className="mt-5 max-w-[60ch] space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
                {personalInfo.about.personalIntro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Tile 2: Visual Card + Spec Sheet (5 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="bento-card flex flex-col overflow-hidden rounded-3xl lg:col-span-5"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090D1B]">
              <img
                src={aboutIllustration}
                alt="Minh họa công nghệ Khoa học máy tính và Trí tuệ nhân tạo"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C1F38]/85 via-[#0C1F38]/20 to-transparent"
              />
              <span className="font-mono-code absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0C1F38]/75 px-3 py-1 text-[11px] font-medium text-sky-200 backdrop-blur-md">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                {personalInfo.universityShort} · Hanoi
              </span>
            </div>

            <dl className="grid flex-1 grid-cols-2 gap-x-5 gap-y-4 p-6">
              <div>
                <dt className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Name
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-main)]">
                  {personalInfo.fullName}
                </dd>
              </div>
              <div>
                <dt className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Age
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-main)]">
                  {age} ({personalInfo.birthDate})
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                  University
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-main)]">
                  {personalInfo.university}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono-code text-[10.5px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-main)]">
                  {personalInfo.address}
                </dd>
              </div>
            </dl>
          </motion.article>

          {/* Tile 3: Personality (4 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.1 }}
            className="bento-card bento-card-hover overflow-hidden rounded-3xl p-6 sm:p-7 lg:col-span-4"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="chip-accent flex h-10 w-10 items-center justify-center rounded-xl">
                <HeartHandshake className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-main)]">
                My Personality
              </h3>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {personalInfo.about.personality.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </motion.article>

          {/* Tile 4: Career Goals (4 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.14 }}
            className="bento-card bento-card-hover overflow-hidden rounded-3xl p-6 sm:p-7 lg:col-span-4"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="chip-accent flex h-10 w-10 items-center justify-center rounded-xl">
                <Rocket className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-main)]">
                My Career Goals
              </h3>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {personalInfo.about.careerGoals.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </motion.article>

          {/* Tile 5: Focus Tags Pulse (4 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.18 }}
            className="bento-card bento-card-hover overflow-hidden rounded-3xl p-6 sm:p-7 lg:col-span-4"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="chip-accent flex h-10 w-10 items-center justify-center rounded-xl">
                <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-main)]">
                Tech Interests
              </h3>
            </div>
            <p className="mb-4 text-sm text-[var(--text-secondary)]">
              Các lĩnh vực tôi đang chủ động học hỏi và thử nghiệm:
            </p>
            <div className="flex flex-wrap gap-2">
              {interestsList.map((interest) => (
                <span
                  key={interest.id}
                  className="font-mono-code chip-accent rounded-lg px-2.5 py-1 text-[11.5px] font-medium"
                >
                  {interest.title}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
