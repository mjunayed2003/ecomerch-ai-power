'use client';

import { useEffect, useState, type ReactNode } from 'react';

/**
 * Defers rendering of browser-only libraries (like Swiper.js) until after
 * client hydration so Next.js Cache Components prerendering never hits
 * `Date.now()` / `new Date()` during SSR.
 */
export function ClientOnly({
  children,
  fallback = null,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!mounted) return <>{fallback}</>;
  return <>{children}</>;
}
