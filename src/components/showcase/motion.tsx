import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from 'motion/react';
import type { ReactNode } from 'react';

export const easeOut = [0.22, 1, 0.36, 1] as const;

export function useEntrance() {
  const reduce = useReducedMotion();
  return {
    reduce,
    fadeUp: (delay = 0) =>
      reduce
        ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
        : {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, ease: easeOut, delay },
          },
  };
}

export interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
}

export function Reveal({ children, delay = 0, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div {...(rest as HTMLMotionProps<'div'>)}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, ease: easeOut, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export { motion, useReducedMotion };
