import { motion } from 'framer-motion';
import { Compass, HeartHandshake, Rocket, User } from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { SectionTitle } from '../components/SectionTitle';
import aboutIllustration from '../assets/about-illustration.jpg';

const cards = [
  {
    key: 'intro',
    title: 'Personal Introduction',
    subtitle: 'Giới thiệu bản thân',
    icon: User,
    accent: 'text-[var(--accent-blue)] border-blue-400/25 bg-blue-500/10',
    paragraphs: personalInfo.about.personalIntro,
  },
  {
    key: 'personality',
    title: 'My Personality',
    subtitle: 'Tính cách & phong cách làm việc',
    icon: HeartHandshake,
    accent: 'text-[var(--accent-cyan)] border-cyan-400/25 bg-cyan-500/10',
    paragraphs: personalInfo.about.personality,
  },
  {
    key: 'goals',
    title: 'My Career Goals',
    subtitle: 'Định hướng phát triển',
    icon: Rocket,
    accent: 'text-[var(--accent-purple)] border-purple-400/25 bg-purple-500/10',
    paragraphs: personalInfo.about.careerGoals,
  },
];

export function About() {
  const age = calculateAge(personalInfo.birthISO);

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="01 / About Me"
          title="Get to know"
          highlight="who I am"
          description="Góc nhìn ngắn gọn về nền tảng học tập, tính cách làm việc và định hướng nghề nghiệp của tôi trong lĩnh vực Công nghệ thông tin."
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Illustration + Quick profile card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="surface-glass flex flex-col overflow-hidden rounded-3xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070d1f]">
              <img
                src={aboutIllustration}
                alt="Minh họa công nghệ Khoa học máy tính và Trí tuệ nhân tạo"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[var(--bg-solid)]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2.5 text-white">
                <Compass className="h-4 w-4 text-cyan-300" />
                <span className="font-mono-code text-xs font-medium tracking-wider text-slate-200">
                  Software Engineering · AI · Machine Learning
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
          </motion.div>

          {/* 3 structured info cards */}
          <div className="flex flex-col gap-5">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.key}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="surface-glass flex-1 rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="mb-3.5 flex items-center gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${card.accent}`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">{card.subtitle}</p>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
