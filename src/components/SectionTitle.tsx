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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-14 max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 backdrop-blur-md ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-cyan)]" />
        <span className="font-mono-code text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem]">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.03rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
