import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Microscope,
  Palette,
  Puzzle,
} from 'lucide-react';
import { interestsList, type InterestItem } from '../data/experience';
import { galleryPhotos } from '../data/gallery';
import { SectionTitle } from '../components/SectionTitle';
import { PhotoShowcaseCard } from '../components/PhotoShowcaseCard';
import { SpotlightCard } from '../components/SpotlightCard';

const iconMap: Record<InterestItem['icon'], typeof BrainCircuit> = {
  brain: BrainCircuit,
  cpu: Cpu,
  code: Code2,
  globe: Globe,
  palette: Palette,
  microscope: Microscope,
  puzzle: Puzzle,
};

export function Interests() {
  const interestPhoto = galleryPhotos[0]; // Photo 01: schoolyard pinwheel

  return (
    <section id="interests" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="07 / Interests"
          title="Fields I"
          highlight="Explore"
          description="Những lĩnh vực công nghệ và tư duy luôn tạo động lực học hỏi mỗi ngày."
        />

        {/* Editorial Bento Split: Photo 01 (left 4 cols) + 7 Interest Cards (right 8 cols) */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
            <PhotoShowcaseCard
              src={interestPhoto.src}
              alt={interestPhoto.alt}
              caption={interestPhoto.caption}
              tag="Memory · 01"
              aspectClass="aspect-[3/4] lg:h-full lg:aspect-auto lg:min-h-[420px]"
              objectPosition="object-top"
              enableParallax
              delay={0.05}
              className="h-full"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {interestsList.map((item, idx) => {
              const Icon = iconMap[item.icon];
              const isLast = idx === interestsList.length - 1;
              return (
                <SpotlightCard
                  key={item.id}
                  delay={idx * 0.04}
                  className={`group rounded-3xl p-5 backdrop-blur-md ${
                    isLast ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="relative z-10 flex items-start gap-4">
                    <motion.span
                      whileHover={{ rotate: -6, scale: 1.08 }}
                      className="chip-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </motion.span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
