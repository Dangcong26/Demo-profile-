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
import { SectionTitle } from '../components/SectionTitle';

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
  return (
    <section id="interests" className="relative py-[72px] sm:py-[104px]">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="07 / Interests"
          title="Fields I"
          highlight="Explore"
          align="center"
          description="Những lĩnh vực công nghệ và tư duy luôn tạo động lực học hỏi mỗi ngày."
        />

        {/* Balanced 7-card Bento Grid: Row 1 (4+4+4) | Row 2 (3+3+3+3) */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {interestsList.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isTopRow = idx < 3;
            const isLastTablet = idx === interestsList.length - 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className={`surface-card surface-card-interactive group flex flex-col rounded-[20px] p-6 ${
                  isTopRow ? 'lg:col-span-4' : 'lg:col-span-3'
                } ${isLastTablet ? 'sm:col-span-2 lg:col-span-3' : ''}`}
              >
                <div className="chip-accent mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
