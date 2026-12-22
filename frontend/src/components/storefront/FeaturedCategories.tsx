'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Mousewheel } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { FEATURED_CATEGORIES, type CategoryFilterKey } from './catalog';
import { ClientOnly } from './ClientOnly';

interface FeaturedCategoriesProps {
  selectedCategory: CategoryFilterKey;
  onSelectCategory: (key: CategoryFilterKey) => void;
}

export function FeaturedCategories({
  selectedCategory,
  onSelectCategory,
}: FeaturedCategoriesProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8">
      <h2 className="text-center text-[20px] font-medium text-[#222831] mb-6">
        Featured Categories
      </h2>

      <div className="relative px-0 sm:px-9">
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous categories"
          className="hidden sm:flex absolute left-0 top-[54px] z-10 h-8 w-8 items-center justify-center rounded-full bg-[#f48721] hover:bg-[#df7513] text-white shadow cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <ClientOnly>
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Mousewheel]}
            mousewheel={{ forceToAxis: true }}
            simulateTouch
            grabCursor
            speed={500}
            threshold={5}
            spaceBetween={18}
            slidesPerView={2.5}
            slidesPerGroup={1}
            breakpoints={{
              480: { slidesPerView: 3.5 },
              640: { slidesPerView: 5 },
              900: { slidesPerView: 6 },
              1100: { slidesPerView: 8 },
            }}
          >
            {FEATURED_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <SwiperSlide key={cat.label}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(active ? 'all' : cat.key)}
                    className="w-full flex flex-col items-center group cursor-pointer"
                  >
                    <div
                      className={`flex h-[124px] w-[124px] sm:h-[132px] sm:w-[132px] items-center justify-center rounded-[18px] bg-white p-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border transition-all group-hover:-translate-y-0.5 group-hover:shadow-md ${
                        active
                          ? 'border-[#f48721] ring-2 ring-[#f48721]/25'
                          : 'border-stone-100'
                      }`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.label}
                        draggable={false}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span
                      className={`mt-2.5 text-center text-[13px] font-medium ${
                        active ? 'text-[#f48721] font-semibold' : 'text-[#222831]'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </ClientOnly>

        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next categories"
          className="hidden sm:flex absolute right-0 top-[54px] z-10 h-8 w-8 items-center justify-center rounded-full bg-[#f48721] hover:bg-[#df7513] text-white shadow cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
