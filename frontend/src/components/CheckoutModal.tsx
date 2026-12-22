'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Loader2,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { api, type CartItem, type Order } from '@/lib/api';
import { resolveProductImage } from '@/components/storefront/catalog';

type DeliveryZone = 'dhaka' | 'outside';

const DELIVERY_CHARGES: Record<DeliveryZone, number> = {
  dhaka: 60,
  outside: 120,
};

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onOrderSuccess: (order: Order) => void;
}

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export function CheckoutModal({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onOrderSuccess,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>('dhaka');
  const [note, setNote] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const lastCapturedRef = useRef<string>('');

  const deliveryCharge = DELIVERY_CHARGES[deliveryZone];
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const grandTotal = cart.length > 0 ? subtotal + deliveryCharge : 0;

  // Incomplete Order Capture: debounce 3 seconds once phone has 11 digits & name is filled
  useEffect(() => {
    if (!isOpen || confirmedOrder) return;

    const cleanPhone = customerPhone.replace(/\D/g, '');
    const trimmedName = customerName.trim();

    if (cleanPhone.length !== 11 || trimmedName.length === 0) {
      return;
    }

    const payload = {
      customerName: trimmedName,
      customerPhone: cleanPhone,
      shippingAddress: shippingAddress.trim() || undefined,
      cartItemsJson: cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
    };

    const serialized = JSON.stringify(payload);
    if (serialized === lastCapturedRef.current) return;

    const timer = setTimeout(() => {
      lastCapturedRef.current = serialized;
      void api.post('/incomplete-orders', payload).catch(() => {
        // Silently ignore background capture failures
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [
    isOpen,
    confirmedOrder,
    customerName,
    customerPhone,
    shippingAddress,
    cart,
  ]);

  if (!isOpen) return null;

  function handleCloseModal() {
    setConfirmedOrder(null);
    setSubmitError(null);
    onClose();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    if (cart.length === 0) {
      setSubmitError('Please add at least one product to your cart.');
      return;
    }

    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (cleanPhone.length !== 11) {
      setSubmitError('Please enter a valid 11-digit phone number (e.g., 017XXXXXXXX).');
      return;
    }

    try {
      setSubmitting(true);
      const { data } = await api.post<Order>('/orders', {
        customerName: customerName.trim(),
        customerPhone: cleanPhone,
        shippingAddress: shippingAddress.trim(),
        deliveryCharge,
        note: note.trim() || undefined,
        items: cart.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      });

      setConfirmedOrder(data);
      setCustomerName('');
      setCustomerPhone('');
      setShippingAddress('');
      setNote('');
      lastCapturedRef.current = '';
      onOrderSuccess(data);
    } catch (error: unknown) {
      const message =
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof (error as { response?: { data?: { message?: unknown } } }).response
          ?.data?.message === 'string'
          ? (error as { response: { data: { message: string } } }).response.data
              .message
          : 'Failed to place order. Please check your details and try again.';
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={handleCloseModal}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Express Checkout"
        className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl bg-[#f5f5f5] shadow-2xl"
      >
        {/* Top White Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#222831]">
              {confirmedOrder ? 'Order Confirmed' : 'One-Page Express Checkout'}
            </h2>
            <p className="text-xs text-[#666666]">
              Home &gt; <span className="text-[#f48721] font-medium">Checkout</span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="rounded-lg p-1.5 text-[#666666] hover:bg-stone-100 hover:text-[#222831] transition-colors cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-10">
            <div className="mx-auto max-w-xl rounded-xl bg-white p-6 sm:p-8 text-center shadow-sm border border-stone-200 space-y-5">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-[#34be82]">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div>
                <span className="inline-block rounded-full bg-[#fbf9f5] border border-[#f48721]/30 px-3 py-1 text-xs font-bold text-[#f48721] mb-2">
                  অর্ডার সফলভাবে সম্পন্ন হয়েছে!
                </span>
                <h3 className="text-2xl font-bold text-[#222831]">
                  Thank you, {confirmedOrder.customerName}!
                </h3>
                <p className="mt-2 text-sm text-[#666666]">
                  Our AI confirmation assistant will shortly call{' '}
                  <span className="font-bold text-[#222831]">
                    {confirmedOrder.customerPhone}
                  </span>{' '}
                  to verify your delivery address.
                </p>
              </div>

              <div className="rounded-xl bg-[#fbf9f5] border border-stone-200 p-4 text-left space-y-2.5 text-sm">
                <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#666666]">
                    Order Number
                  </span>
                  <span className="font-mono text-base font-extrabold text-[#f48721]">
                    {confirmedOrder.orderNumber}
                  </span>
                </div>

                {confirmedOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#252a34]">
                      {item.product?.name ?? 'Product'} × {item.quantity}
                    </span>
                    <span className="font-semibold text-[#222831]">
                      {formatBDT(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between text-xs sm:text-sm text-[#666666]">
                  <span>Delivery Charge</span>
                  <span>{formatBDT(confirmedOrder.deliveryCharge)}</span>
                </div>

                <div className="flex justify-between border-t border-stone-200 pt-2.5 text-base font-extrabold text-[#222831]">
                  <span>Total Payable (COD)</span>
                  <span className="text-[#f48721]">
                    {formatBDT(confirmedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-md bg-[#f48721] hover:bg-[#df7513] px-6 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
                <Link
                  href="/admin"
                  onClick={handleCloseModal}
                  className="rounded-md border border-[#cccccc] bg-white hover:bg-stone-50 px-5 py-2.5 text-sm font-semibold text-[#222831] transition-colors"
                >
                  View in Admin Panel
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 grid lg:grid-cols-12 gap-5">
            {/* Left Column: Order Review + Shipping Address */}
            <div className="lg:col-span-7 space-y-5">
              {/* Order Review Card */}
              <div className="rounded-xl bg-white p-4 sm:p-5 shadow-sm border border-stone-200/80">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="h-5 w-1 rounded-full bg-[#f48721]" />
                  <h3 className="text-base font-bold text-[#222831]">
                    Order review
                  </h3>
                </div>

                {cart.length === 0 ? (
                  <div className="py-6 text-center text-sm text-[#666666]">
                    <ShoppingBag className="h-8 w-8 mx-auto text-stone-300 mb-2" />
                    Your cart is empty. Close this window to add products.
                  </div>
                ) : (
                  <div className="divide-y divide-stone-100">
                    {cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white border border-stone-200 p-1 overflow-hidden">
                            <img
                              src={resolveProductImage(product)}
                              alt={product.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#222831]">
                              {product.name}
                            </p>
                            <div className="mt-1 inline-flex items-center gap-2">
                              <span className="text-xs text-[#666666]">Qty:</span>
                              <div className="inline-flex items-center rounded border border-stone-200">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(product.id, -1)}
                                  className="px-1.5 py-0.5 text-[#666666] hover:text-[#f48721] cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2 text-xs font-bold text-[#222831]">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(product.id, 1)}
                                  className="px-1.5 py-0.5 text-[#666666] hover:text-[#f48721] cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-sm font-bold text-[#f48721]">
                            {formatBDT(product.price * quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            className="flex h-7 w-7 items-center justify-center rounded bg-red-50 text-[#ff3f33] hover:bg-red-100 transition-colors cursor-pointer"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Shipping Address Card */}
              <div className="rounded-xl bg-white p-4 sm:p-5 shadow-sm border border-stone-200/80 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-5 w-1 rounded-full bg-[#f48721]" />
                  <h3 className="text-base font-bold text-[#222831]">
                    Shipping Address
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-[#252a34] mb-1"
                    >
                      Your Full Name <span className="text-[#ff3f33]">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="আপনার নাম লিখুন"
                      className="w-full rounded-md border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm text-[#222831] placeholder:text-[#aaaaaa] focus:border-[#f48721] focus:outline-none focus:ring-2 focus:ring-[#f48721]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-[#252a34] mb-1"
                    >
                      Phone Number (11 digits) <span className="text-[#ff3f33]">*</span>
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center rounded-l-md border border-r-0 border-[#e5e7eb] bg-[#f5f5f5] px-2.5 text-xs font-bold text-[#222831]">
                        +88
                      </span>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full rounded-r-md border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm text-[#222831] placeholder:text-[#aaaaaa] focus:border-[#f48721] focus:outline-none focus:ring-2 focus:ring-[#f48721]/20"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold text-[#252a34] mb-1"
                  >
                    Full Delivery Address <span className="text-[#ff3f33]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="h-4 w-4 text-[#aaaaaa] absolute left-3 top-3" />
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="ex: House no. / building / street / area / district"
                      className="w-full rounded-md border border-[#e5e7eb] bg-white pl-9 pr-3 py-2 text-sm text-[#222831] placeholder:text-[#aaaaaa] focus:border-[#f48721] focus:outline-none focus:ring-2 focus:ring-[#f48721]/20"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#252a34] mb-2">
                    Delivery Area <span className="text-[#ff3f33]">*</span>
                  </span>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryZone('dhaka')}
                      className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                        deliveryZone === 'dhaka'
                          ? 'border-[#f48721] bg-[#fff8f0] ring-1 ring-[#f48721]'
                          : 'border-[#e5e7eb] bg-white hover:border-stone-300'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold text-[#222831]">
                          Inside Dhaka
                        </span>
                        <span className="text-[11px] text-[#666666]">
                          ঢাকার ভিতরে (২৪ ঘন্টা)
                        </span>
                      </div>
                      <span className="text-sm font-extrabold text-[#f48721]">
                        ৳60
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryZone('outside')}
                      className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                        deliveryZone === 'outside'
                          ? 'border-[#f48721] bg-[#fff8f0] ring-1 ring-[#f48721]'
                          : 'border-[#e5e7eb] bg-white hover:border-stone-300'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold text-[#222831]">
                          Outside Dhaka
                        </span>
                        <span className="text-[11px] text-[#666666]">
                          ঢাকার বাইরে (৪৮-৭২ ঘন্টা)
                        </span>
                      </div>
                      <span className="text-sm font-extrabold text-[#f48721]">
                        ৳120
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Payment, Totals, Notes & CTA */}
            <div className="lg:col-span-5 space-y-5">
              {/* Payment Method */}
              <div className="rounded-xl bg-white p-4 sm:p-5 shadow-sm border border-stone-200/80 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-5 w-1 rounded-full bg-[#f48721]" />
                  <h3 className="text-base font-bold text-[#222831]">
                    Payment method
                  </h3>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-[#f48721] bg-[#fff8f0] p-3">
                  <div className="flex items-center gap-2.5">
                    <Truck className="h-5 w-5 text-[#f48721]" />
                    <div>
                      <p className="text-xs font-bold text-[#222831]">
                        Cash On Delivery
                      </p>
                      <p className="text-[11px] text-[#666666]">
                        Pay in cash when you receive your parcel
                      </p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-[#f48721] shrink-0" />
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-[#fbf9f5] px-3 py-2 text-[11px] text-[#666666]">
                  <PhoneCall className="h-3.5 w-3.5 text-[#f48721] shrink-0" />
                  <span>
                    Instant AI confirmation call will be placed after order submission.
                  </span>
                </div>
              </div>

              {/* Order Summary & Note */}
              <div className="rounded-xl bg-white p-4 sm:p-5 shadow-sm border border-stone-200/80 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#666666]">
                    <span>Sub total</span>
                    <span className="font-semibold text-[#222831]">
                      {subtotal.toLocaleString('en-BD')}.00 BDT
                    </span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>Delivery cost</span>
                    <span className="font-semibold text-[#222831]">
                      {cart.length > 0 ? `${deliveryCharge}.00 BDT` : '0 BDT'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-2.5 text-base font-extrabold text-[#222831]">
                    <span>Total</span>
                    <span className="text-[#f48721]">
                      {grandTotal.toLocaleString('en-BD')}.00 BDT
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label
                      htmlFor="checkout-note"
                      className="text-xs font-semibold text-[#252a34]"
                    >
                      Special notes (Optional)
                    </label>
                    <span className="text-[11px] text-[#aaaaaa]">
                      {note.length} / 90
                    </span>
                  </div>
                  <textarea
                    id="checkout-note"
                    rows={2}
                    maxLength={90}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Any special delivery instructions..."
                    className="w-full rounded-md border border-[#e5e7eb] bg-white px-3 py-2 text-xs text-[#222831] placeholder:text-[#aaaaaa] focus:border-[#f48721] focus:outline-none focus:ring-2 focus:ring-[#f48721]/20"
                  />
                </div>

                {submitError && (
                  <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-[#ff3f33]">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || cart.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#f48721] hover:bg-[#df7513] py-3.5 px-4 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>PLACE ORDER ({formatBDT(grandTotal)})</>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
