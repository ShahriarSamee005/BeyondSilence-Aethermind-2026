'use client';

import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from '@/i18n/navigation';
import { spring } from '@/lib/motion';

const MotionLink = motion.create(Link);

/** TEMPORARY (P0): Motion hover/press card (design.md §4.3), links to the app placeholder. */
export function HoverCard({ title, body }: { title: string; body: string }) {
  return (
    <MotionLink
      href="/app"
      whileHover={{ y: -4 }}
      whileFocus={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={spring.soft}
      className="group block max-w-md rounded-lg border border-border bg-surface p-6 text-ink shadow-sm transition-[box-shadow,border-color] hover:border-honey/40 hover:shadow-md"
    >
      <span className="mb-4 inline-grid size-12 place-items-center rounded-md bg-honey text-on-honey transition-transform group-hover:rotate-[4deg]">
        <LayoutDashboard aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </span>
      <span className="flex items-center gap-2 font-display text-h3 font-semibold">
        {title}
        <ArrowRight aria-hidden="true" className="size-5 text-amber-text" strokeWidth={1.75} />
      </span>
      <span className="mt-2 block text-ink-muted">{body}</span>
    </MotionLink>
  );
}
