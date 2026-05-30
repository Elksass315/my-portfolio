'use client';

import { motion } from 'framer-motion';

type SectionHeadingProps = {
  children: string;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <motion.h2
      className="mb-12 text-3xl font-bold text-[var(--text-primary)] md:text-4xl"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45 }}
    >
      {children}
    </motion.h2>
  );
}
