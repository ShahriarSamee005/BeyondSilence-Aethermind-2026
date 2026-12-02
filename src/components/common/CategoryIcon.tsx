import { Shapes, Sun, Users, Utensils, type LucideIcon, type LucideProps } from 'lucide-react';
import { createElement } from 'react';

/** Lucide icons named by `Category.icon` in the data files. */
const categoryIcons: Record<string, LucideIcon> = { Sun, Users, Utensils };

/** Renders a category's icon from its name (falls back to a generic shape). */
export function CategoryIcon({ name, ...props }: LucideProps & { name: string }) {
  return createElement(categoryIcons[name] ?? Shapes, {
    'aria-hidden': true,
    strokeWidth: 1.75,
    ...props,
  });
}
