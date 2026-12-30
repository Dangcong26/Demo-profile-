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
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}
    >
      <div
        className={`chip-accent mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
        <span className="font-mono-code text-xs font-medium uppercase tracking-[0.12em]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-balance text-3xl font-bold leading-[1.15] text-[var(--text-primary)] sm:text-4xl lg:text-[2.5rem]">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
