import {
  BookOpen,
  Hand,
  House,
  MessagesSquare,
  Presentation,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

/** Keys of the `nav` message namespace that name a page. */
export type NavKey =
  | 'home'
  | 'learn'
  | 'practice'
  | 'translate'
  | 'progress'
  | 'teacher'
  | 'landing'
  | 'howItWorks'
  | 'institutions'
  | 'pricing'
  | 'impact';

export interface NavItem {
  key: NavKey;
  href: string;
  icon?: LucideIcon;
}

/**
 * App pages, in the order rule R1 requires everywhere (sidebar, tab bar, command
 * menu): Home, Learn, Practice, Translate, Progress.
 */
export const appPrimaryNav: NavItem[] = [
  { key: 'home', href: '/app', icon: House },
  { key: 'learn', href: '/app/learn', icon: BookOpen },
  { key: 'practice', href: '/app/practice', icon: Hand },
  { key: 'translate', href: '/app/translate', icon: MessagesSquare },
  { key: 'progress', href: '/app/progress', icon: TrendingUp },
];

/** Round 1 ships the Teacher view only; Settings and Premium come after Round 1. */
export const appSecondaryNav: NavItem[] = [
  { key: 'teacher', href: '/app/teacher', icon: Presentation },
];

/** Mobile tab bar: the first four primary pages; the rest live in the More sheet. */
export const mobileTabNav = appPrimaryNav.slice(0, 4);
export const moreSheetNav: NavItem[] = [appPrimaryNav[4], ...appSecondaryNav];

/**
 * Marketing top bar links (design.md §5.1). Round 1 has one public page, so these
 * jump to its sections (plan.md §0.4: no separate Institutions/Pricing/Impact pages).
 */
export const marketingNav: NavItem[] = [
  { key: 'howItWorks', href: '/#how-it-works' },
  { key: 'institutions', href: '/#institutions' },
  { key: 'pricing', href: '/#pricing' },
  { key: 'impact', href: '/#impact' },
];

/** Public pages and sections, for the command menu. */
export const sitePages: NavItem[] = [{ key: 'landing', href: '/' }, ...marketingNav];

/** Active-link test. `pathname` comes from next-intl (no locale prefix). */
export function isActive(pathname: string, href: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (href === '/app' || href === '/') return path === href;
  return path === href || path.startsWith(`${href}/`);
}
