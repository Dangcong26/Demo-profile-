import { motion } from 'framer-motion';
import { Compass, HeartHandshake, Rocket, User } from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { SectionTitle } from '../components/SectionTitle';
import aboutIllustration from '../assets/about-illustration.jpg';

export function About() {
  const age = calculateAge(personalInfo.birthISO);

  return (
    <section id="about" className="relative py-[72px] sm:py-[104px]">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="01 / About Me"
          title="Get to know"
          highlight="who I am"
          description="Góc nhìn ngắn gọn về nền tảng học tập, tính cách làm việc và định hướng nghề nghiệp của tôi trong lĩnh vực Công nghệ thông tin."
        />

        {/* Bento Grid (12 columns on desktop) */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left tall tile: Illustration + Profile Quick Facts */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card flex flex-col overflow-hidden rounded-[20px] lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070b14]">
              <img
                src={aboutIllustration}
                alt="Minh họa công nghệ Khoa học máy tính và Trí tuệ nhân tạo"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070b14]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2 text-slate-100">
                <Compass className="h-4 w-4 text-sky-400" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono-code text-xs font-medium tracking-wider">
                  Software Engineering · AI · ML
                </span>
              </div>
            </div>

            <dl className="grid flex-1 grid-cols-1 gap-x-6 gap-y-4 p-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Full Name
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.fullName}
                </dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Date of Birth
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.birthDate} ({age} tuổi)
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  University
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.university}
                </dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Major / Cohort
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.major} · {personalInfo.cohort}
                </dd>
              </div>
              <div>
                <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {personalInfo.address}
                </dd>
              </div>
            </dl>
          </motion.article>

          {/* Right Bento Stack (7 cols) */}
          <div className="grid gap-6 lg:col-span-7 lg:grid-rows-[auto_1fr]">
            {/* Wide Personal Introduction tile */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="surface-card surface-card-interactive rounded-[20px] p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center gap-3.5">
                <span className="chip-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <User className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Personal Introduction
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">Giới thiệu bản thân</p>
                </div>
              </div>
              <div className="max-w-[65ch] space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                {personalInfo.about.personalIntro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.article>

            {/* Two side-by-side Bento tiles: Personality & Career Goals */}
            <div className="grid gap-6 sm:grid-cols-2">
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="surface-card surface-card-interactive flex flex-col rounded-[20px] p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-cyan)]">
                    <HeartHandshake className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      My Personality
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">Tính cách &amp; làm việc</p>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {personalInfo.about.personality.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="surface-card surface-card-interactive flex flex-col rounded-[20px] p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent-indigo)]">
                    <Rocket className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      My Career Goals
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">Định hướng &amp; mục tiêu</p>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {personalInfo.about.careerGoals.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
