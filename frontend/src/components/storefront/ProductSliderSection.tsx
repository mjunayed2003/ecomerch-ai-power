'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Mousewheel, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import type { CartItem, Product } from '@/lib/api';
import { resolveProductImage } from './catalog';
import { ClientOnly } from './ClientOnly';

interface ProductSliderSectionProps {
  id?: string;
  title: string;
  ctaLabel?: string;
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onBuyNow?: (product: Product) => void;
  onViewAll?: () => void;
  /** Set true for static 5-col x 2-row grids like "Just For You" */
  gridMode?: boolean;
}

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export function ProductSliderSection({
  id,
  title,
  ctaLabel = 'VIEW ALL ITEMS',
  products,
  cart,
  onAddToCart,
  onUpdateQty,
  onViewAll,
  gridMode = false,
}: ProductSliderSectionProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);

  if (products.length === 0) return null;

  function renderCard(product: Product, idx: number) {
    const inCart = cart.find((c) => c.product.id === product.id);
    const savings = product.price >= 1200 ? 150 : product.price >= 600 ? 80 : 40;
    const oldPrice = product.price + savings;
    const percent = Math.round((savings / oldPrice) * 100);
    const imgSrc = resolveProductImage(product);

    return (
      <article
        key={product.id}
        className="flex h-full flex-col rounded bg-white border border-[#cccccc] p-2 hover:shadow-md transition-shadow select-none"
      >
        <Link
          href={`/products/${product.slug}`}
          draggable={false}
          className="relative aspect-square rounded overflow-hidden bg-white flex items-center justify-center p-2"
        >
          {idx < 2 && (
            <span className="absolute top-1.5 left-1.5 z-10 rounded bg-[#f48721] px-1.5 py-0.5 text-[10px] font-semibold text-white">
              Best Selling
            </span>
          )}
          <span className="absolute top-1.5 right-1.5 z-10 rounded bg-[#34be82] px-1.5 py-0.5 text-[10px] font-semibold text-white">
            Save {percent}%
          </span>

          <img
            src={imgSrc}
            alt={product.name}
            draggable={false}
            className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        <div className="flex-1 flex flex-col pt-2.5 px-1">
          <Link
            href={`/products/${product.slug}`}
            draggable={false}
            className="text-[14px] sm:text-[15px] font-medium text-[#222831] hover:text-[#f48721] transition-colors leading-snug line-clamp-2 min-h-[40px]"
          >
            {product.name}
          </Link>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-[15px] sm:text-base font-semibold text-[#f48721]">
              {formatBDT(product.price)}
            </span>
            <del className="text-xs sm:text-sm text-[#aaaaaa]">
              {formatBDT(oldPrice)}
            </del>
          </div>

          <div className="mt-3">
            {inCart ? (
              <div className="flex h-9 items-center justify-between rounded border border-[#f48721] overflow-hidden">
                <button
                  type="button"
                  onClick={() => onUpdateQty(product.id, -1)}
                  className="h-full px-3 bg-[#f48721] hover:bg-[#df7513] text-white cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs font-bold text-[#222831]">
                  {inCart.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(product.id, 1)}
                  className="h-full px-3 bg-[#f48721] hover:bg-[#df7513] text-white cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                disabled={product.stockQty <= 0}
                className="w-full inline-flex h-9 items-center justify-center gap-1.5 rounded border border-[#f48721] bg-white text-[#f48721] hover:bg-[#f48721] hover:text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                Add To Cart
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <section
      id={id}
      className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 scroll-mt-16"
    >
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-[20px] font-semibold text-[#222831]">{title}</h2>
          <div className="mt-1 h-[2.5px] w-12 rounded-full bg-[#f48721]" />
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#f48721] hover:underline cursor-pointer"
        >
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {gridMode ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product, idx) => renderCard(product, idx))}
        </div>
      ) : (
        <div className="relative group/slider">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={`Previous ${title}`}
            className="hidden sm:flex opacity-0 group-hover/slider:opacity-100 absolute -left-3 top-[42%] -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-[#f48721] hover:bg-[#df7513] text-white shadow-md transition-opacity cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <ClientOnly>
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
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
              {products.map((product, idx) => (
                <SwiperSlide key={product.id} className="!h-auto">
                  {renderCard(product, idx)}
                </SwiperSlide>
              ))}
            </Swiper>
          </ClientOnly>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={`Next ${title}`}
            className="hidden sm:flex opacity-0 group-hover/slider:opacity-100 absolute -right-3 top-[42%] -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-[#f48721] hover:bg-[#df7513] text-white shadow-md transition-opacity cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
