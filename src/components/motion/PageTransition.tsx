'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { usePathname } from '@/i18n/navigation';
import { duration, ease } from '@/lib/motion';

/**
 * App route change (design.md §4.3): content fades in with y 8 px over 250 ms.
 * Keyed on the pathname so it replays on every navigation. No exit animation: the
 * App Router swaps pages immediately, so an exit would only delay the new page.
 * Only the content animates; the sidebar and top bar never do.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.base, ease: ease.out }}
    >
      {children}
    </motion.div>
  );
}
