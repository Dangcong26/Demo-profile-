import { motion } from 'framer-motion';
import {
  HeartHandshake,
  Rocket,
  Sparkles,
  User,
} from 'lucide-react';
import { personalInfo, calculateAge } from '../data/personal';
import { interestsList } from '../data/experience';
import { galleryPhotos } from '../data/gallery';
import { SectionTitle } from '../components/SectionTitle';
import { PhotoShowcaseCard } from '../components/PhotoShowcaseCard';
import { SpotlightCard } from '../components/SpotlightCard';

export function About() {
  const age = calculateAge(personalInfo.birthISO);
  const aboutPhoto = galleryPhotos[1]; // Photo 02: blackboard & bouquet portrait

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg-secondary)]/55 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-[#38BDF8]/18 blur-[60px]"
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
          <SpotlightCard
            className="flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-[#38BDF8]/22 via-[#BAE6FD]/20 to-transparent blur-[48px]"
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

              {/* Compact Spec Row integrated inside story card */}
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--border)] pt-6 sm:grid-cols-4">
                <div>
                  <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Name
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-[var(--text-main)] sm:text-sm">
                    {personalInfo.fullName}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Age
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-[var(--text-main)] sm:text-sm">
                    {age} ({personalInfo.birthDate})
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Location
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-[var(--text-main)] sm:text-sm">
                    {personalInfo.address}
                  </dd>
                </div>
              </dl>
            </div>
          </SpotlightCard>

          {/* Tile 2: Photo 02 Editorial Portrait with Scroll Parallax & Lightbox (5 cols) */}
          <div className="lg:col-span-5">
            <PhotoShowcaseCard
              src={aboutPhoto.src}
              alt={aboutPhoto.alt}
              caption={aboutPhoto.caption}
              tag="Memory · 02"
              aspectClass="aspect-[3/4] lg:h-full lg:min-h-[380px] lg:aspect-auto"
              objectPosition="object-top"
              enableParallax
              delay={0.08}
              className="h-full"
            />
          </div>

          {/* Tile 3: Personality (4 cols) */}
          <SpotlightCard delay={0.1} className="rounded-3xl p-6 sm:p-7 lg:col-span-4">
            <div className="relative z-10">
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
            </div>
          </SpotlightCard>

          {/* Tile 4: Career Goals (4 cols) */}
          <SpotlightCard delay={0.14} className="rounded-3xl p-6 sm:p-7 lg:col-span-4">
            <div className="relative z-10">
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
            </div>
          </SpotlightCard>

          {/* Tile 5: Focus Tags Pulse (4 cols) */}
          <SpotlightCard delay={0.18} className="rounded-3xl p-6 sm:p-7 lg:col-span-4">
            <div className="relative z-10">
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
                  <motion.span
                    key={interest.id}
                    whileHover={{ y: -2 }}
                    className="font-mono-code chip-accent rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors"
                  >
                    {interest.title}
                  </motion.span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
