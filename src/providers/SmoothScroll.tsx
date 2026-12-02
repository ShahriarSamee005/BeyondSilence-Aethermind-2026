'use client';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

function ScrollTriggerSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

/** On route change, jump to the top (techspec §8.3). */
function ScrollToTopOnRouteChange() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
}

export function SmoothScroll({
  children,
  enabled,
}: {
  children: React.ReactNode;
  enabled: boolean;
}) {
  const lenisRef = useRef<LenisRef>(null);
  useEffect(() => {
    if (!enabled) return;
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [enabled]);

  // Re-measure ScrollTrigger positions once web fonts have loaded (techspec §8.2).
  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!enabled) return <>{children}</>;
  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}>
      <ScrollTriggerSync />
      <ScrollToTopOnRouteChange />
      {children}
    </ReactLenis>
  );
}
