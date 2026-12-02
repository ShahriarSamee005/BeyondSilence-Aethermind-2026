'use client';

import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from '@/i18n/navigation';
import { spring } from '@/lib/motion';

const MotionLink = motion.create(Link);

/** TEMPORARY (P0): Motion hover/press card, links to the app placeholder. */
export function HoverCard({ title, body }: { title: string; body: string }) {
  return (
    <MotionLink
      href="/app"
      whileHover={{ y: -4 }}
      whileFocus={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={spring.soft}
      className="group block max-w-md rounded-lg border border-border bg-surface p-6 text-foreground shadow-card transition-colors hover:bg-surface-hover"
    >
      {/* Ghost icon tile: primary-soft fill, 1.5 px primary/50 border, primary-text icon. */}
      <span className="mb-4 inline-grid size-12 place-items-center rounded-[27%] border-[1.5px] border-primary/50 bg-primary-soft text-primary-text transition-transform group-hover:rotate-[4deg]">
        <LayoutDashboard aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </span>
      <span className="flex items-center gap-2 text-h3 font-bold tracking-tight">
        {title}
        <ArrowRight aria-hidden="true" className="size-5 text-primary-text" strokeWidth={1.75} />
      </span>
      <span className="mt-2 block font-normal text-muted-foreground">{body}</span>
    </MotionLink>
  );
}
