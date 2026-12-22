'use client';

import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import type { CartItem, Product } from '@/lib/api';
import { resolveProductImage } from '@/components/storefront/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onAddProduct: (product: Product) => void;
  onProceedToCheckout: () => void;
}

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  onUpdateQty,
  onRemove,
  onAddProduct,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const cartIds = new Set(cart.map((item) => item.product.id));
  const upsellProducts = products.filter((p) => !cartIds.has(p.id)).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className="relative z-10 flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#222831]">
            Shopping Cart
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#f48721] transition-colors cursor-pointer"
          >
            Close
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fbf9f5] text-[#f48721] mb-3">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="text-sm font-semibold text-[#222831]">
                Your shopping cart is empty
              </p>
              <p className="text-xs text-[#666666] mt-1 max-w-[240px]">
                Add pure organic products from Ghorer Bazar to start your order.
              </p>
            </div>
          ) : (
            cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-start gap-3 rounded-lg border border-stone-200 bg-white p-3"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-white border border-stone-200 p-1 overflow-hidden">
                  <img
                    src={resolveProductImage(product)}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#222831] leading-snug line-clamp-2">
                      {product.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="text-stone-400 hover:text-[#ff3f33] transition-colors p-0.5 cursor-pointer"
                      aria-label={`Remove ${product.name}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-full border border-[#ececec] bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="px-2 py-1 text-[#666666] hover:text-[#f48721] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-6 text-center text-xs font-bold text-[#222831]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="px-2 py-1 text-[#666666] hover:text-[#f48721] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <p className="text-xs text-[#666666]">
                      × {formatBDT(product.price)} ={' '}
                      <span className="font-bold text-[#f48721]">
                        {formatBDT(product.price * quantity)}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Upsell Strip ("You May Also Like") */}
        {upsellProducts.length > 0 && (
          <div className="border-t border-stone-200 bg-[#fbf9f5] px-5 py-3">
            <p className="text-xs font-bold text-[#222831] mb-2">
              You May Also Like
            </p>
            <div className="space-y-2">
              {upsellProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#222831]">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-[#f48721]">
                      {formatBDT(item.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddProduct(item)}
                    className="shrink-0 rounded-full bg-[#f48721] hover:bg-[#df7513] px-2.5 py-1 text-[11px] font-bold text-white transition-colors cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-stone-200 bg-white px-5 py-4 space-y-3">
          <div className="flex items-center justify-between text-base">
            <span className="font-semibold text-[#222831]">Total:</span>
            <span className="font-extrabold text-[#222831]">
              {formatBDT(subtotal)}
            </span>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={onProceedToCheckout}
            className="w-full rounded-md bg-[#f48721] hover:bg-[#df7513] py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            CHECKOUT
          </button>
        </div>
      </aside>
    </div>
  );
}
