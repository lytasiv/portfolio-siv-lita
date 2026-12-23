import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={
        align === 'center'
          ? 'max-w-2xl mx-auto text-center mb-12 md:mb-16'
          : 'max-w-2xl mb-12 md:mb-16'
      }
    >
      <p className="font-mono text-xs tracking-wider text-[#0757B5] dark:text-sky-400 tabular-nums mb-3">
        {index}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white leading-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300/80 leading-relaxed">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
