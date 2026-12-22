'use client';

import Link from 'next/link';
import { Flame, Minus, Plus, ShoppingCart } from 'lucide-react';
import type { CartItem, Product } from '@/lib/api';
import { resolveProductImage } from './catalog';

interface TopSellingSectionProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onBuyNow: (product: Product) => void;
}

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export function TopSellingSection({
  products,
  cart,
  onAddToCart,
  onUpdateQty,
  onBuyNow,
}: TopSellingSectionProps) {
  const topFour = products.slice(0, 4);
  if (topFour.length === 0) return null;

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10">
      <h2 className="text-center text-[24px] font-medium text-[#222831] mb-6">
        Top Selling Products
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {topFour.map((product, idx) => {
          const inCart = cart.find((c) => c.product.id === product.id);
          const savings = product.price >= 1700 ? 100 : 50;
          const oldPrice = product.price + savings;
          const imgSrc = resolveProductImage(product);

          return (
            <article
              key={product.id}
              className="relative flex flex-col sm:flex-row items-center rounded-lg bg-white overflow-hidden px-4 py-5 sm:py-4 gap-4 sm:gap-6 hover:shadow-md transition-shadow"
            >
              {/* Top-Right Red Best Selling Badge (on top row cards like ghorerbazar.com) */}
              {idx < 2 && (
                <span className="absolute top-0 right-0 z-10 inline-flex items-center gap-1 rounded-bl-lg bg-[#ff3f33] px-2.5 py-1 text-[11px] font-bold text-white">
                  <Flame className="h-3 w-3" />
                  Best Selling
                </span>
              )}

              {/* Left 1:1 Square Product Photo */}
              <Link
                href={`/products/${product.slug}`}
                className="w-[210px] sm:w-[230px] shrink-0 aspect-square bg-white flex items-center justify-center"
              >
                <img
                  src={imgSrc}
                  alt={product.name}
                  className="h-full w-full object-contain hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Right Content Area (Clean, exact Ghorer Bazar hierarchy) */}
              <div className="flex-1 w-full flex flex-col justify-center space-y-2.5">
                <Link
                  href={`/products/${product.slug}`}
                  className="block text-[18px] font-medium text-[#222831] hover:text-[#f48721] leading-snug"
                >
                  {product.name}
                </Link>

                <div className="flex items-baseline gap-2.5">
                  <span className="text-[16px] font-bold text-[#f48721]">
                    {formatBDT(product.price)}
                  </span>
                  <del className="text-[14px] font-normal text-[#767a7a]">
                    {formatBDT(oldPrice)}
                  </del>
                </div>

                <div>
                  <span className="inline-block rounded-full bg-[#bfdb38] px-2.5 py-0.5 text-[11px] font-semibold text-[#222831]">
                    Save {formatBDT(savings)}
                  </span>
                </div>

                {/* Compact Side-by-Side Buttons */}
                <div className="pt-2 flex items-center gap-2.5">
                  {inCart ? (
                    <div className="flex h-9 w-[124px] items-center justify-between rounded border border-[#f48721] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="h-full px-3 bg-[#f48721] hover:bg-[#df7513] text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-sm font-bold text-[#222831]">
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
                      className="inline-flex h-9 px-3.5 items-center justify-center gap-1.5 rounded border border-[#f48721] bg-white text-[#f48721] hover:bg-[#fff6ed] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Add To Cart
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onBuyNow(product)}
                    disabled={product.stockQty <= 0}
                    className="inline-flex h-9 px-4 items-center justify-center gap-1.5 rounded bg-[#f48721] hover:bg-[#df7513] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Buy now
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
