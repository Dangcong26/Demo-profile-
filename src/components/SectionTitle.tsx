import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}: SectionTitleProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-14 max-w-2xl'}
    >
      <div
        className={`chip-accent mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 backdrop-blur-md ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#0369A1] to-[#38BDF8]"
        />
        <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em]">
          {eyebrow}
        </span>
      </div>

      {/* Masked clip-path text reveal on scroll */}
      <div className="overflow-hidden pb-1">
        <motion.h2
          initial={{ y: '100%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-[var(--text-main)] sm:text-4xl lg:text-[2.75rem]"
        >
          {title}{' '}
          {highlight && <span className="text-gradient">{highlight}</span>}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
