'use client';
import { ReactNode, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LightModeContext } from '@/app/lib/context';
import { HEADER_HEIGHT, LIGHT_MODE_SENTINEL_ID } from '@/app/lib/navigation';

export default function Providers({ children }: { children: ReactNode }) {
  const [isLightMode, setIsLightMode] = useState(false);

  /* Light mode once the sentinel (top of the About section) scrolls above the header's bottom edge */
  useEffect(() => {
    const sentinel = document.getElementById(LIGHT_MODE_SENTINEL_ID);
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const headerEdge = entry.rootBounds?.top ?? HEADER_HEIGHT;
        setIsLightMode(!entry.isIntersecting && entry.boundingClientRect.top < headerEdge);
      },
      { rootMargin: `-${HEADER_HEIGHT}px 0px 0px 0px` }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  /* Match the browser's address bar to the header */
  useEffect(() => {
    const token = isLightMode ? '--color-primary' : '--color-background';
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
  }, [isLightMode]);

  return (
    <MotionConfig reducedMotion='user'>
      <LightModeContext.Provider value={isLightMode}>
        {children}
      </LightModeContext.Provider>
    </MotionConfig>
  );
}
