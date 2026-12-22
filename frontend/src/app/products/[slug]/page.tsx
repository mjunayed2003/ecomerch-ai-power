'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Minus,
  PhoneCall,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { CheckoutModal } from '@/components/CheckoutModal';
import { Footer } from '@/components/storefront/Footer';
import { resolveProductImage } from '@/components/storefront/catalog';
import { api, type CartItem, type Order, type Product } from '@/lib/api';

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

function ProductDetailContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderNotice, setOrderNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    api
      .get<Product>(`/products/${slug}`)
      .then(({ data }) => {
        if (active) {
          setProduct(data);
          setError(null);
        }
      })
      .catch(() => {
        if (active) {
          setError('Product not found or backend server is unavailable.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  function handleBuyNow() {
    if (!product) return;
    setCart([{ product, quantity }]);
    setCheckoutOpen(true);
  }

  function updateCartQty(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(productId: string) {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }

  function handleOrderSuccess(order: Order) {
    setCart([]);
    setOrderNotice(
      `Order ${order.orderNumber} confirmed! Our AI assistant will call ${order.customerPhone} shortly.`,
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#222831]">
      {/* Simple Top Bar */}
      <header className="bg-[#041f1e] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-5 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#f48721] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Ghorer Bazar
          </Link>
          <Link
            href="/track-order"
            className="text-xs font-semibold text-stone-200 hover:text-[#f48721]"
          >
            Track Order
          </Link>
        </div>
      </header>

      {orderNotice && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-emerald-900">
          {orderNotice}
        </div>
      )}

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-5 py-8">
        {loading ? (
          <div className="rounded-xl bg-white border border-stone-200 p-16 flex flex-col items-center justify-center text-[#666666]">
            <Loader2 className="h-7 w-7 animate-spin text-[#f48721] mb-2" />
            <p className="text-sm font-medium">Loading product details...</p>
          </div>
        ) : error || !product ? (
          <div className="rounded-xl bg-white border border-stone-200 p-12 text-center space-y-3">
            <p className="text-base font-bold text-[#222831]">
              {error ?? 'Product not found'}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-[#f48721] px-5 py-2.5 text-sm font-bold text-white"
            >
              Return to Storefront
            </Link>
          </div>
        ) : (
          <div className="rounded-xl bg-white border border-stone-200 shadow-xs p-5 sm:p-8 grid lg:grid-cols-12 gap-8">
            {/* Product Image */}
            <div className="lg:col-span-5 flex items-center justify-center rounded-xl bg-[#fbf9f5] border border-stone-200/80 p-8 aspect-square">
              <img
                src={resolveProductImage(product)}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#f48721] px-2.5 py-0.5 text-xs font-bold text-white">
                    {product.isCombo ? 'Combo Offer' : '100% Organic'}
                  </span>
                  {product.batchNo && (
                    <span className="rounded bg-stone-100 border border-stone-200 px-2.5 py-0.5 text-xs font-mono text-[#666666]">
                      Batch: {product.batchNo}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      product.stockQty > 0
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {product.stockQty > 0
                      ? `In Stock (${product.stockQty} available)`
                      : 'Out of Stock'}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222831]">
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#f48721]">
                    {formatBDT(product.price)}
                  </span>
                  <del className="text-lg text-[#767a7a]">
                    {formatBDT(product.price + (product.price >= 1000 ? 150 : 80))}
                  </del>
                  <span className="rounded-full bg-[#bfdb38] px-2.5 py-0.5 text-xs font-bold text-[#222831]">
                    Save {formatBDT(product.price >= 1000 ? 150 : 80)}
                  </span>
                </div>

                <p className="text-sm text-[#666666] leading-relaxed">
                  {product.description ||
                    '100% pure Bangladeshi organic food sourced directly from trusted producers and hygienically packed for your family.'}
                </p>

                {/* Quantity & CTA */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center rounded-md border border-[#cccccc] bg-white h-11">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3.5 h-full text-[#222831] hover:text-[#f48721] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-10 text-center text-sm font-bold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3.5 h-full text-[#222831] hover:text-[#f48721] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={product.stockQty <= 0}
                    onClick={handleBuyNow}
                    className="flex-1 min-w-[200px] inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#f48721] hover:bg-[#df7513] px-6 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    অর্ডার করুন ({formatBDT(product.price * quantity)})
                  </button>
                </div>
              </div>

              {/* Trust Highlights */}
              <div className="grid sm:grid-cols-3 gap-3 border-t border-stone-200 pt-5 text-xs">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#34be82] shrink-0 mt-0.5" />
                  <span>100% Lab-Tested Pure Organic Product</span>
                </div>
                <div className="flex items-start gap-2">
                  <Truck className="h-4 w-4 text-[#f48721] shrink-0 mt-0.5" />
                  <span>Dhaka ৳60 (24h) • Outside Dhaka ৳120</span>
                </div>
                <div className="flex items-start gap-2">
                  <PhoneCall className="h-4 w-4 text-[#f48721] shrink-0 mt-0.5" />
                  <span>Instant AI Confirmation Call &amp; COD</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Cash on Delivery available all over Bangladesh — pay only when
                  you receive your parcel.
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fbf9f5] text-[#666666]">
          <Loader2 className="h-7 w-7 animate-spin text-[#f48721]" />
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}
