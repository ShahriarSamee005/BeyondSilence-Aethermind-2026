'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import { ease, entrance } from '@/lib/motion';

/**
 * Scroll reveal (design.md §4.3): rise + fade, 16 px, 400 ms ease-out, plays once.
 * With reduce motion, MotionConfig turns the rise off and the fade becomes instant-ish.
 */
export function Reveal({
  delay = 0,
  as = 'div',
  ...props
}: HTMLMotionProps<'div'> & { delay?: number; as?: 'div' | 'section' | 'li' }) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y: entrance.y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: entrance.duration, ease: ease.out, delay }}
      {...props}
    />
  );
}
