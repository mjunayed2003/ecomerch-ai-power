'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import type { CategoryFilterKey } from './catalog';

interface HeroSectionProps {
  onSelectCategory: (key: CategoryFilterKey) => void;
  onOpenCheckout: () => void;
}

const SLIDES = [
  {
    id: 1,
    alt: 'ঝোলা, দানাদার অথবা পাটালি — সিজনের সেরা গুড়',
    category: 'gurr' as CategoryFilterKey,
    image: '/ghorerbazar/banners/hero-gurr.jpg',
  },
  {
    id: 2,
    alt: 'ঘরের বাজার সবার জন্য ভালো',
    category: 'all' as CategoryFilterKey,
    image: '/ghorerbazar/banners/hero-brand.jpg',
  },
  {
    id: 3,
    alt: 'খাঁটি গাওয়া ঘি, সরিষার তেল ও সুন্দরবনের মধু',
    category: 'oil-ghee' as CategoryFilterKey,
    image: '/ghorerbazar/banners/hero-1.jpg',
  },
];

export function HeroSection({ onSelectCategory }: HeroSectionProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-5">
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Left 8-col Main Hero Swiper */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-lg bg-[#123326] aspect-[977/388] group shadow-xs">
          {mounted ? (
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop
              grabCursor
              speed={550}
              className="h-full w-full hero-swiper"
            >
              {SLIDES.map((slide) => (
                <SwiperSlide key={slide.id} className="h-full w-full">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(slide.category)}
                    className="block h-full w-full cursor-pointer"
                    aria-label={slide.alt}
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <button
              type="button"
              onClick={() => onSelectCategory(SLIDES[0].category)}
              className="block h-full w-full cursor-pointer"
              aria-label={SLIDES[0].alt}
            >
              <img
                src={SLIDES[0].image}
                alt={SLIDES[0].alt}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </button>
          )}

          {/* Hover Prev / Next Arrows */}
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous banner"
            className="opacity-0 group-hover:opacity-100 absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded bg-white/90 hover:bg-white text-[#f48721] shadow transition-opacity cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next banner"
            className="opacity-0 group-hover:opacity-100 absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded bg-white/90 hover:bg-white text-[#f48721] shadow transition-opacity cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right 4-col Static Promo Banner */}
        <button
          type="button"
          onClick={() => onSelectCategory('gurr')}
          className="lg:col-span-4 relative overflow-hidden rounded-lg aspect-[476/388] lg:aspect-auto lg:h-full cursor-pointer group shadow-xs"
          aria-label="ঝোলা, দানাদার অথবা পাটালি প্রি-অর্ডার করুন এখনি"
        >
          <img
            src="/ghorerbazar/banners/hero-side-gurr.jpg"
            alt="ঝোলা, দানাদার অথবা পাটালি সিজনের সেরা গুড়"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>
      </div>
    </section>
  );
}
