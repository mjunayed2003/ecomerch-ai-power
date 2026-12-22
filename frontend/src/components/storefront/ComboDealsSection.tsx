'use client';

import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';
import { Mousewheel, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import type { Product } from '@/lib/api';
import { resolveProductImage } from './catalog';
import { ClientOnly } from './ClientOnly';

interface ComboDealsSectionProps {
  combos: Product[];
  onBuyNow: (product: Product) => void;
  onViewAllCombos: () => void;
}

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}.00`;
}

export function ComboDealsSection({
  combos,
  onBuyNow,
  onViewAllCombos,
}: ComboDealsSectionProps) {
  if (combos.length === 0) return null;

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10">
      <div className="rounded-2xl bg-[#fdf5ec] border border-[#f48721]/10 px-5 sm:px-7 pt-6 pb-4">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#f48721] text-white">
              <Gift className="h-4 w-4" />
            </span>
            <h2 className="text-[20px] font-semibold text-[#222831]">
              Exclusive Combo Deals
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllCombos}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#f48721] hover:bg-[#041f1e] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            View All Combos
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Real Swiper.js GPU-Accelerated Combo Slider (exact ghorerbazar.com snap glide) */}
        <ClientOnly>
          <Swiper
            modules={[Pagination, Mousewheel]}
            pagination={{ clickable: true }}
            mousewheel={{ forceToAxis: true }}
            simulateTouch
            grabCursor
            speed={550}
            threshold={5}
            spaceBetween={16}
            slidesPerView={2}
            slidesPerGroup={1}
            breakpoints={{
              640: { slidesPerView: 3 },
              900: { slidesPerView: 4 },
              1140: { slidesPerView: 5 },
            }}
            className="gb-swiper"
          >
            {combos.map((combo) => {
              const savings = 250;
              const oldPrice = combo.price + savings;
              const pct = ((savings / oldPrice) * 100).toFixed(1);
              const imgSrc = resolveProductImage(combo);

              return (
                <SwiperSlide key={combo.id} className="!h-auto">
                  <article className="relative flex h-full flex-col rounded-md bg-white border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow select-none">
                    <span className="absolute top-0 left-0 z-10 rounded-br-md bg-[#34be82] px-2 py-0.5 text-[10px] font-semibold text-white">
                      Save {pct}%
                    </span>
                    <span className="absolute top-0 right-0 z-10 rounded-bl-md bg-[#f48721] px-2 py-0.5 text-[10px] font-semibold text-white">
                      Combo Offer
                    </span>

                    <Link
                      href={`/products/${combo.slug}`}
                      draggable={false}
                      className="aspect-[5/4] bg-white flex items-center justify-center p-4 pt-7"
                    >
                      <img
                        src={imgSrc}
                        alt={combo.name}
                        draggable={false}
                        className="h-full w-full object-contain hover:scale-105 transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between p-3 pt-1">
                      <div>
                        <Link
                          href={`/products/${combo.slug}`}
                          draggable={false}
                          className="block text-[14px] font-medium text-[#222831] hover:text-[#f48721] line-clamp-2 min-h-[40px] leading-snug"
                        >
                          {combo.name}
                        </Link>
                        <div className="mt-1.5 flex items-baseline gap-2">
                          <span className="text-[14px] font-semibold text-[#f48721]">
                            {formatBDT(combo.price)}
                          </span>
                          <del className="text-xs text-[#aaaaaa]">
                            {formatBDT(oldPrice)}
                          </del>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBuyNow(combo)}
                        className="mt-3 w-full rounded bg-[#f48721] hover:bg-[#041f1e] py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        View Details
                      </button>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </ClientOnly>
      </div>
    </section>
  );
}
