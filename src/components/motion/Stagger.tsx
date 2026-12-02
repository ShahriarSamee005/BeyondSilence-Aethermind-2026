'use client';

import { motion, type HTMLMotionProps, type Variants } from 'motion/react';
import { ease, entrance, stagger } from '@/lib/motion';

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: stagger } },
};

const child: Variants = {
  hidden: { opacity: 0, y: entrance.y },
  show: { opacity: 1, y: 0, transition: { duration: entrance.duration, ease: ease.out } },
};

/** Parent that staggers its `StaggerItem` children by 60 ms when it scrolls into view. */
export function Stagger({
  as = 'div',
  ...props
}: HTMLMotionProps<'div'> & { as?: 'div' | 'ul' | 'ol' }) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      variants={parent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      {...props}
    />
  );
}

export function StaggerItem({
  as = 'div',
  ...props
}: HTMLMotionProps<'div'> & { as?: 'div' | 'li' }) {
  const Comp = motion[as] as typeof motion.div;
  return <Comp variants={child} {...props} />;
}
