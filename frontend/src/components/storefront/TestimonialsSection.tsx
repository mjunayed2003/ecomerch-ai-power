'use client';

import { Quote, Star } from 'lucide-react';
import { Mousewheel, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { TESTIMONIALS } from './catalog';
import { ClientOnly } from './ClientOnly';

export function TestimonialsSection() {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-12 pb-6">
      <div className="text-center mb-7">
        <h2 className="text-[20px] font-semibold text-[#222831]">
          What Our Customers Say
        </h2>
        <div className="mx-auto mt-1 h-[2.5px] w-12 rounded-full bg-[#f48721]" />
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
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="gb-swiper"
        >
          {TESTIMONIALS.map((review) => (
            <SwiperSlide key={review.name} className="!h-auto">
              <article className="flex h-full flex-col justify-between rounded-xl bg-white border border-stone-200/80 p-6 shadow-xs select-none">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5 text-[#f8b400]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-[#f8b400]" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#f48721]/40" />
                  </div>

                  <p className="text-sm text-[#252a34] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-stone-100 pt-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${review.avatarBg}`}
                  >
                    {review.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#222831]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#767a7a]">{review.role}</p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </ClientOnly>
    </section>
  );
}
