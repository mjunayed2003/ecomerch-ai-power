'use client';

import { ArrowRight } from 'lucide-react';
import { Mousewheel, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { ClientOnly } from './ClientOnly';

const BRAND_LOGOS = [
  { name: 'GhorerBazar', image: '/ghorerbazar/brand/logo.png' },
  { name: 'Glarvest', image: '/ghorerbazar/brands/glarvest.png' },
  { name: 'Khejuri', image: '/ghorerbazar/brands/khejuri.png' },
  { name: 'Shosti Food', image: '/ghorerbazar/brands/shosti-food.png' },
  { name: 'Honeyraj', image: '/ghorerbazar/brands/honeyraj.png' },
];

export function BrandsSection() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10">
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-[20px] font-semibold text-[#222831]">
            Our Brands
          </h2>
          <div className="mt-1 h-[2.5px] w-12 rounded-full bg-[#f48721]" />
        </div>
        <a
          href="#all-products"
          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#f48721] hover:underline"
        >
          SEE ALL
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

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
            1024: { slidesPerView: 4 },
          }}
          className="gb-swiper"
        >
          {BRAND_LOGOS.map((brand) => (
            <SwiperSlide key={brand.name}>
              <div className="flex h-[84px] items-center justify-center rounded-lg bg-white border border-stone-200/80 px-5 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-[#f48721]/40 transition-all select-none">
                <img
                  src={brand.image}
                  alt={brand.name}
                  draggable={false}
                  className="max-h-[54px] w-auto object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </ClientOnly>
    </section>
  );
}
