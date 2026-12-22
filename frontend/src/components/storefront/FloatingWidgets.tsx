'use client';

import { useEffect, useState } from 'react';
import { ChevronUp, MessageCircle, ShoppingBag } from 'lucide-react';

interface FloatingWidgetsProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}.00`;
}

export function FloatingWidgets({
  cartCount,
  cartSubtotal,
  onOpenCart,
}: FloatingWidgetsProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 120);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - scrollProgress);

  return (
    <>
      {/* Right-Edge Sticky Cart Tab (Iconic Ghorer Bazar Element) */}
      <button
        type="button"
        onClick={onOpenCart}
        aria-label="Open shopping cart"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col overflow-hidden rounded-l-lg shadow-lg border border-r-0 border-stone-200 cursor-pointer group"
      >
        <span className="flex flex-col items-center justify-center bg-[#f48721] group-hover:bg-[#df7513] px-3 py-2 text-white transition-colors">
          <ShoppingBag className="h-4 w-4 mb-0.5" />
          <span className="text-[11px] font-bold whitespace-nowrap">
            {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
          </span>
        </span>
        <span className="bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#f48721] whitespace-nowrap">
          {formatBDT(cartSubtotal)}
        </span>
      </button>

      {/* Bottom-Right Scroll-To-Top (with Live Circular Scroll Progress Ring) & Chat Bubble */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-[#f48721] hover:bg-[#df7513] text-white shadow-lg transition-all duration-300 cursor-pointer ${
            showScrollTop
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-3 scale-75 pointer-events-none'
          }`}
        >
          {/* Circular Progress Ring — fills on scroll down, unwinds on scroll up */}
          <svg
            viewBox="0 0 48 48"
            className="absolute inset-0 h-full w-full -rotate-90 pointer-events-none"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="3"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#041f1e"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-75 ease-out"
            />
          </svg>

          <ChevronUp className="h-5 w-5 relative z-10 stroke-[2.5]" />
        </button>

        <a
          href="tel:+8809642922922"
          aria-label="Call Ghorer Bazar Support"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f48721] hover:bg-[#df7513] text-white shadow-lg transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}
