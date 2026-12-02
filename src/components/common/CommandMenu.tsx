'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useUi } from '@/stores/ui';

/** The palette (cmdk + dialog) loads only the first time it opens (techspec §1.2). */
const CommandPalette = dynamic(() => import('./CommandPalette').then((m) => m.CommandPalette), {
  ssr: false,
});

/** ⌘K / Ctrl K toggles the command menu anywhere it is mounted. */
export function CommandMenu() {
  const open = useUi((s) => s.commandOpen);
  const setOpen = useUi((s) => s.setCommandOpen);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!useUi.getState().commandOpen);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  if (open && !loaded) setLoaded(true);
  if (!loaded) return null;
  return <CommandPalette open={open} onOpenChange={setOpen} />;
}
