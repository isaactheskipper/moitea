import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  amount?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  amount = 0.18,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const offset = direction === 'up' ? { y: 32 } : direction === 'left' ? { x: 36 } : direction === 'right' ? { x: -36 } : {};

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
