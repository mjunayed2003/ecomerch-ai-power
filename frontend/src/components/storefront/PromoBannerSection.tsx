'use client';

import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { CategoryFilterKey } from './catalog';

interface PromoBannerSectionProps {
  onSelectCategory: (key: CategoryFilterKey) => void;
}

export function PromoBannerSection({
  onSelectCategory,
}: PromoBannerSectionProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#041f1e] via-[#123d35] to-[#f48721] text-white p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#bfdb38]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Shosti Food &amp; Glarvest Certified Organic Collection
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
            সুস্থ পরিবারের জন্য প্রতিদিনের খাঁটি রান্নার সামগ্রী ও অর্গানিক অয়েল
          </h2>
          <p className="text-xs sm:text-sm text-stone-100/90">
            Lab-tested cold-pressed oils, authentic spices, and USDA Organic
            certified essentials delivered nationwide with Cash on Delivery.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectCategory('organic')}
          className="shrink-0 inline-flex items-center gap-2 rounded-md bg-white text-[#041f1e] hover:bg-[#fbf9f5] px-6 py-3 text-sm font-extrabold transition-colors cursor-pointer shadow"
        >
          Shop Certified Organic
          <ArrowRight className="h-4 w-4 text-[#f48721]" />
        </button>
      </div>
    </section>
  );
}
