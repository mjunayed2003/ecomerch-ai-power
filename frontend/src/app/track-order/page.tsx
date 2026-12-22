'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Package,
  Search,
  Truck,
} from 'lucide-react';
import { Footer } from '@/components/storefront/Footer';
import { api, type Order } from '@/lib/api';

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export default function TrackOrderPage() {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [matches, setMatches] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;

    try {
      setSearching(true);
      setError(null);
      const { data } = await api.get<Order[]>('/orders');
      const found = data.filter(
        (order) =>
          order.orderNumber.toLowerCase().includes(q) ||
          order.customerPhone.replace(/\D/g, '').includes(q.replace(/\D/g, '')),
      );
      setMatches(found);
      setSearched(true);
    } catch {
      setError('Could not connect to backend server at http://localhost:4000.');
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#222831]">
      <header className="bg-[#041f1e] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-5 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#f48721]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Storefront
          </Link>
          <span className="text-xs font-bold text-[#f48721]">
            GHORER BAZAR TRACKING
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-5 py-10 space-y-6">
        <div className="rounded-xl bg-white border border-stone-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#f48721]" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#222831]">
              Track Your Order
            </h1>
          </div>
          <p className="text-sm text-[#666666]">
            Enter your Order Number (e.g., <code className="font-mono">GB-...</code>)
            or 11-digit phone number to check live delivery status.
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[#aaaaaa] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Order Number (GB-...) or Phone Number (017...)"
                className="w-full h-11 rounded-md border border-[#cccccc] pl-10 pr-4 text-sm focus:border-[#f48721] focus:outline-none focus:ring-2 focus:ring-[#f48721]/20"
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#f48721] hover:bg-[#df7513] px-6 text-sm font-bold text-white cursor-pointer disabled:opacity-60"
            >
              {searching ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                'Track Order'
              )}
            </button>
          </form>

          {error && (
            <p className="text-xs font-medium text-[#ff3f33]">{error}</p>
          )}
        </div>

        {searched && matches.length === 0 && (
          <div className="rounded-xl bg-white border border-stone-200 p-10 text-center text-[#666666]">
            <Package className="h-10 w-10 mx-auto text-stone-300 mb-2" />
            <p className="font-semibold text-[#222831]">
              No order found matching &ldquo;{query}&rdquo;
            </p>
            <p className="text-xs mt-1">
              Double-check your order number or phone number and try again.
            </p>
          </div>
        )}

        {matches.map((order) => (
          <article
            key={order.id}
            className="rounded-xl bg-white border border-stone-200 p-6 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
              <div>
                <span className="text-xs text-[#666666]">Order Number</span>
                <p className="font-mono text-lg font-extrabold text-[#f48721]">
                  {order.orderNumber}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {order.status.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase text-[#767a7a]">
                  Customer
                </p>
                <p className="font-bold text-[#222831] mt-0.5">
                  {order.customerName}
                </p>
                <p className="text-xs text-[#666666]">{order.customerPhone}</p>
                <p className="text-xs text-[#666666] mt-1">
                  {order.shippingAddress}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-[#767a7a]">
                  Items &amp; Total
                </p>
                <ul className="mt-1 space-y-1 text-xs text-[#252a34]">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      {item.quantity}× {item.product?.name ?? item.productId}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 font-extrabold text-[#f48721]">
                  Total: {formatBDT(order.totalAmount)} (COD)
                </p>
              </div>
            </div>

            {(order.courierName || order.trackingCode) && (
              <div className="flex items-center gap-2 rounded-lg bg-[#fbf9f5] border border-stone-200 px-3.5 py-2.5 text-xs">
                <Truck className="h-4 w-4 text-[#f48721]" />
                <span>
                  Courier: <strong>{order.courierName ?? 'Assigned'}</strong>
                  {order.trackingCode && (
                    <>
                      {' '}
                      • Tracking Code:{' '}
                      <code className="font-mono font-bold">
                        {order.trackingCode}
                      </code>
                    </>
                  )}
                </span>
              </div>
            )}
          </article>
        ))}
      </main>

      <Footer />
    </div>
  );
}
