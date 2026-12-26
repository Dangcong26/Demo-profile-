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
    <section id="interests" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="07 / Interests"
          title="Fields I"
          highlight="Explore"
          align="center"
          description="Những lĩnh vực công nghệ và tư duy luôn tạo động lực học hỏi mỗi ngày."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interestsList.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isLastRowSpan = idx === interestsList.length - 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={`surface-glass group rounded-2xl p-5 transition-colors hover:border-[var(--border-strong)] ${
                  isLastRowSpan ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--accent-blue)]/15 via-[var(--accent-cyan)]/10 to-[var(--accent-purple)]/15 text-[var(--accent-cyan)] transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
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
