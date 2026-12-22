'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  Clock,
  Leaf,
  Loader2,
  Package,
  Phone,
  PlusCircle,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  UserX,
} from 'lucide-react';
import {
  api,
  ORDER_STATUSES,
  type IncompleteOrder,
  type IncompleteOrderCartItem,
  type Order,
  type OrderStatus,
  type Product,
} from '@/lib/api';

type AdminTab = 'orders' | 'incomplete' | 'products';

function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-BD', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getFraudBadge(score: number) {
  if (score >= 70) {
    return {
      label: `High Risk (${score}%)`,
      className: 'bg-red-100 text-red-800 border-red-200',
      icon: ShieldAlert,
    };
  }
  if (score >= 35) {
    return {
      label: `Medium (${score}%)`,
      className: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: AlertTriangle,
    };
  }
  return {
    label: `Low Risk (${score}%)`,
    className: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: ShieldCheck,
  };
}

function getStatusBadgeClass(status: OrderStatus): string {
  switch (status) {
    case 'AI_CONFIRMED':
    case 'HUMAN_CONFIRMED':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'SHIPPED':
      return 'bg-blue-50 text-blue-800 border-blue-200';
    case 'DELIVERED':
      return 'bg-green-100 text-green-900 border-green-300';
    case 'CANCELLED':
    case 'RETURNED':
      return 'bg-red-50 text-red-800 border-red-200';
    case 'UNREACHABLE':
      return 'bg-orange-50 text-orange-800 border-orange-200';
    default:
      return 'bg-amber-50 text-amber-900 border-amber-200';
  }
}

function parseCartItems(raw: unknown): IncompleteOrderCartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is IncompleteOrderCartItem =>
      typeof item === 'object' && item !== null && 'name' in item,
  );
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');

  const [orders, setOrders] = useState<Order[]>([]);
  const [incompleteOrders, setIncompleteOrders] = useState<IncompleteOrder[]>(
    [],
  );
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  // New Product Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [price, setPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [stockQty, setStockQty] = useState('50');
  const [batchNo, setBatchNo] = useState('');
  const [description, setDescription] = useState('');
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [productFeedback, setProductFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const fetchDashboardData = useCallback(async () => {
    const [ordersRes, incompleteRes, productsRes] = await Promise.all([
      api.get<Order[]>('/orders'),
      api.get<IncompleteOrder[]>('/incomplete-orders'),
      api.get<Product[]>('/products'),
    ]);
    return {
      orders: ordersRes.data,
      incompleteOrders: incompleteRes.data,
      products: productsRes.data,
    };
  }, []);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDashboardData();
      setOrders(data.orders);
      setIncompleteOrders(data.incompleteOrders);
      setProducts(data.products);
    } catch {
      setError(
        'Unable to connect to the backend API at http://localhost:4000. Please ensure the NestJS server is running.',
      );
    } finally {
      setLoading(false);
    }
  }, [fetchDashboardData]);

  useEffect(() => {
    let active = true;

    fetchDashboardData()
      .then((data) => {
        if (!active) return;
        setOrders(data.orders);
        setIncompleteOrders(data.incompleteOrders);
        setProducts(data.products);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setError(
          'Unable to connect to the backend API at http://localhost:4000. Please ensure the NestJS server is running.',
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchDashboardData]);

  async function handleStatusChange(orderId: string, newStatus: OrderStatus) {
    try {
      setUpdatingOrderId(orderId);
      const { data } = await api.patch<Order>(`/orders/${orderId}/status`, {
        status: newStatus,
      });
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? data : order)),
      );
    } catch {
      setError('Failed to update order status. Please try again.');
    } finally {
      setUpdatingOrderId(null);
    }
  }

  async function handleCreateProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProductFeedback(null);

    try {
      setCreatingProduct(true);
      const { data } = await api.post<Product>('/products', {
        name: name.trim(),
        slug: (slug.trim() || slugify(name)).trim(),
        price: Number(price),
        costPrice: costPrice ? Number(costPrice) : 0,
        stockQty: stockQty ? Number(stockQty) : 0,
        batchNo: batchNo.trim() || undefined,
        description: description.trim() || undefined,
      });

      setProducts((prev) => [data, ...prev]);
      setName('');
      setSlug('');
      setSlugTouched(false);
      setPrice('');
      setCostPrice('');
      setStockQty('50');
      setBatchNo('');
      setDescription('');
      setProductFeedback({
        type: 'success',
        message: `Product "${data.name}" added successfully.`,
      });
    } catch (err: unknown) {
      const msg =
        typeof err === 'object' &&
        err !== null &&
        'response' in err &&
        typeof (err as { response?: { data?: { message?: unknown } } }).response
          ?.data?.message === 'string'
          ? (err as { response: { data: { message: string } } }).response.data
              .message
          : 'Failed to create product. Check that the slug is unique.';
      setProductFeedback({ type: 'error', message: msg });
    } finally {
      setCreatingProduct(false);
    }
  }

  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'PENDING_CONFIRMATION',
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#222831]">
      {/* Top Bar */}
      <header className="bg-[#041f1e] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f48721] text-white">
              <Leaf className="h-5 w-5 stroke-[2.4]" />
            </span>
            <div>
              <h1 className="text-base sm:text-lg font-bold leading-none">
                Ghorer Bazar Admin
              </h1>
              <span className="text-[11px] text-stone-300">
                Orders, AI Call Logs &amp; Inventory
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAllData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
              />
              Refresh
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#f48721] hover:bg-[#df7513] text-white font-semibold px-3.5 py-1.5 text-xs sm:text-sm transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Storefront
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-stone-500 text-xs font-semibold uppercase tracking-wide">
              <span>Total Orders</span>
              <ShoppingBag className="h-4 w-4 text-[#1B4332]" />
            </div>
            <p className="text-2xl font-extrabold text-[#1B4332] mt-2">
              {orders.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-stone-500 text-xs font-semibold uppercase tracking-wide">
              <span>Pending Confirmation</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-amber-700 mt-2">
              {pendingOrdersCount}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-stone-500 text-xs font-semibold uppercase tracking-wide">
              <span>Incomplete Checkouts</span>
              <UserX className="h-4 w-4 text-orange-600" />
            </div>
            <p className="text-2xl font-extrabold text-orange-700 mt-2">
              {incompleteOrders.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-stone-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-stone-500 text-xs font-semibold uppercase tracking-wide">
              <span>Active Products</span>
              <Package className="h-4 w-4 text-emerald-700" />
            </div>
            <p className="text-2xl font-extrabold text-stone-900 mt-2">
              {products.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#f48721] text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Orders ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('incomplete')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'incomplete'
                ? 'bg-[#f48721] text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <UserX className="h-4 w-4" />
            Incomplete Orders ({incompleteOrders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'products'
                ? 'bg-[#f48721] text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            <Package className="h-4 w-4" />
            Products ({products.length})
          </button>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 font-medium">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl bg-white border border-stone-200 p-12 flex flex-col items-center justify-center text-stone-500">
            <Loader2 className="h-7 w-7 animate-spin text-[#1B4332] mb-2" />
            <p className="text-sm font-medium">Loading dashboard data...</p>
          </div>
        ) : (
          <>
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="rounded-2xl bg-white border border-stone-200 shadow-sm overflow-hidden">
                {orders.length === 0 ? (
                  <div className="p-12 text-center text-stone-500">
                    <ShoppingBag className="h-10 w-10 mx-auto text-stone-300 mb-2" />
                    <p className="font-semibold text-stone-800">No orders yet</p>
                    <p className="text-xs mt-1">
                      Place a test order from the storefront to see it appear here.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-stone-50 border-b border-stone-200 text-xs font-bold uppercase tracking-wider text-stone-600">
                          <th className="py-3.5 px-4">Order</th>
                          <th className="py-3.5 px-4">Customer</th>
                          <th className="py-3.5 px-4">Items</th>
                          <th className="py-3.5 px-4">Total</th>
                          <th className="py-3.5 px-4">Fraud Risk</th>
                          <th className="py-3.5 px-4">AI Call</th>
                          <th className="py-3.5 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200">
                        {orders.map((order) => {
                          const fraud = getFraudBadge(order.fraudRiskScore);
                          const FraudIcon = fraud.icon;
                          const latestCall = order.callLogs?.[0];

                          return (
                            <tr
                              key={order.id}
                              className="hover:bg-stone-50/70 align-top"
                            >
                              <td className="py-4 px-4 whitespace-nowrap">
                                <span className="font-mono font-bold text-[#1B4332] block">
                                  {order.orderNumber}
                                </span>
                                <span className="text-xs text-stone-500">
                                  {formatDateTime(order.createdAt)}
                                </span>
                              </td>

                              <td className="py-4 px-4 max-w-xs">
                                <p className="font-semibold text-stone-900">
                                  {order.customerName}
                                </p>
                                <a
                                  href={`tel:${order.customerPhone}`}
                                  className="inline-flex items-center gap-1 text-xs font-mono text-[#1B4332] hover:underline mt-0.5"
                                >
                                  <Phone className="h-3 w-3" />
                                  {order.customerPhone}
                                </a>
                                <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                                  {order.shippingAddress}
                                </p>
                                {order.note && (
                                  <p className="text-[11px] text-amber-800 bg-amber-50 rounded px-1.5 py-0.5 mt-1 inline-block">
                                    Note: {order.note}
                                  </p>
                                )}
                              </td>

                              <td className="py-4 px-4">
                                <ul className="space-y-1 text-xs text-stone-700">
                                  {order.items.map((item) => (
                                    <li key={item.id}>
                                      <span className="font-semibold">
                                        {item.quantity}×
                                      </span>{' '}
                                      {item.product?.name ?? item.productId}
                                    </li>
                                  ))}
                                </ul>
                              </td>

                              <td className="py-4 px-4 whitespace-nowrap">
                                <p className="font-extrabold text-stone-900">
                                  {formatBDT(order.totalAmount)}
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  Del: {formatBDT(order.deliveryCharge)}
                                </p>
                              </td>

                              <td className="py-4 px-4 whitespace-nowrap">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${fraud.className}`}
                                >
                                  <FraudIcon className="h-3.5 w-3.5" />
                                  {fraud.label}
                                </span>
                              </td>

                              <td className="py-4 px-4 max-w-xs">
                                {latestCall ? (
                                  <div className="space-y-1">
                                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-[#1B4332]">
                                      <Bot className="h-3 w-3" />
                                      {latestCall.status}
                                    </span>
                                    {latestCall.summary && (
                                      <p className="text-xs text-stone-600 line-clamp-2">
                                        {latestCall.summary}
                                      </p>
                                    )}
                                  </div>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-xs text-stone-400">
                                    <Bot className="h-3.5 w-3.5" />
                                    Queued / Pending
                                  </span>
                                )}
                              </td>

                              <td className="py-4 px-4 whitespace-nowrap">
                                <select
                                  aria-label={`Order status for ${order.orderNumber}`}
                                  value={order.status}
                                  disabled={updatingOrderId === order.id}
                                  onChange={(e) =>
                                    void handleStatusChange(
                                      order.id,
                                      e.target.value as OrderStatus,
                                    )
                                  }
                                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 cursor-pointer ${getStatusBadgeClass(
                                    order.status,
                                  )}`}
                                >
                                  {ORDER_STATUSES.map((status) => (
                                    <option
                                      key={status}
                                      value={status}
                                      className="bg-white text-stone-900"
                                    >
                                      {status.replace(/_/g, ' ')}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* INCOMPLETE ORDERS TAB */}
            {activeTab === 'incomplete' && (
              <div className="rounded-2xl bg-white border border-stone-200 shadow-sm overflow-hidden">
                {incompleteOrders.length === 0 ? (
                  <div className="p-12 text-center text-stone-500">
                    <UserX className="h-10 w-10 mx-auto text-stone-300 mb-2" />
                    <p className="font-semibold text-stone-800">
                      No abandoned checkouts captured
                    </p>
                    <p className="text-xs mt-1">
                      When a shopper types their name and 11-digit phone on the
                      checkout form, it will appear here after 3 seconds.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-stone-50 border-b border-stone-200 text-xs font-bold uppercase tracking-wider text-stone-600">
                          <th className="py-3.5 px-4">Captured At</th>
                          <th className="py-3.5 px-4">Customer</th>
                          <th className="py-3.5 px-4">Phone</th>
                          <th className="py-3.5 px-4">Address</th>
                          <th className="py-3.5 px-4">Cart Snapshot</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200">
                        {incompleteOrders.map((entry) => {
                          const items = parseCartItems(entry.cartItemsJson);
                          return (
                            <tr
                              key={entry.id}
                              className="hover:bg-stone-50/70 align-top"
                            >
                              <td className="py-4 px-4 whitespace-nowrap text-xs text-stone-500">
                                {formatDateTime(entry.updatedAt)}
                              </td>
                              <td className="py-4 px-4 font-semibold text-stone-900">
                                {entry.customerName || '—'}
                              </td>
                              <td className="py-4 px-4 whitespace-nowrap">
                                <a
                                  href={`tel:${entry.customerPhone}`}
                                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#1B4332] bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg hover:bg-emerald-100"
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                  {entry.customerPhone}
                                </a>
                              </td>
                              <td className="py-4 px-4 text-xs text-stone-600 max-w-xs">
                                {entry.shippingAddress || 'Not entered yet'}
                              </td>
                              <td className="py-4 px-4">
                                {items.length > 0 ? (
                                  <ul className="space-y-1 text-xs text-stone-700">
                                    {items.map((item, idx) => (
                                      <li key={`${item.productId}-${idx}`}>
                                        <span className="font-semibold">
                                          {item.quantity}×
                                        </span>{' '}
                                        {item.name} ({formatBDT(item.price)})
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <span className="text-xs text-stone-400">
                                    Empty cart
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* PRODUCTS TAB */}
            {activeTab === 'products' && (
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Add Product Form */}
                <form
                  onSubmit={handleCreateProduct}
                  className="lg:col-span-4 rounded-2xl bg-white border border-stone-200 shadow-sm p-5 space-y-4"
                >
                  <div className="flex items-center gap-2 text-[#1B4332] border-b border-stone-200 pb-3">
                    <PlusCircle className="h-5 w-5" />
                    <h2 className="font-bold text-base">Add New Product</h2>
                  </div>

                  <div>
                    <label
                      htmlFor="prod-name"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Product Name *
                    </label>
                    <input
                      id="prod-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (!slugTouched) {
                          setSlug(slugify(e.target.value));
                        }
                      }}
                      placeholder="e.g., Organic Black Seed Oil 250ml"
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prod-slug"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Slug *
                    </label>
                    <input
                      id="prod-slug"
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setSlug(e.target.value);
                      }}
                      placeholder="organic-black-seed-oil-250ml"
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm font-mono focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="prod-price"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        Price (৳) *
                      </label>
                      <input
                        id="prod-price"
                        type="number"
                        min={0}
                        required
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="850"
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="prod-cost"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        Cost Price (৳)
                      </label>
                      <input
                        id="prod-cost"
                        type="number"
                        min={0}
                        value={costPrice}
                        onChange={(e) => setCostPrice(e.target.value)}
                        placeholder="600"
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="prod-stock"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        Stock Qty
                      </label>
                      <input
                        id="prod-stock"
                        type="number"
                        min={0}
                        value={stockQty}
                        onChange={(e) => setStockQty(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="prod-batch"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        Batch No
                      </label>
                      <input
                        id="prod-batch"
                        type="text"
                        value={batchNo}
                        onChange={(e) => setBatchNo(e.target.value)}
                        placeholder="BS-2026-01"
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="prod-desc"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Description
                    </label>
                    <textarea
                      id="prod-desc"
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Short product description..."
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>

                  {productFeedback && (
                    <div
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                        productFeedback.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-red-50 border-red-200 text-red-700'
                      }`}
                    >
                      {productFeedback.type === 'success' && (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      )}
                      {productFeedback.message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={creatingProduct}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#f48721] hover:bg-[#df7513] text-white font-bold py-2.5 px-4 text-sm transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {creatingProduct ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      'Add Product'
                    )}
                  </button>
                </form>

                {/* Products Table */}
                <div className="lg:col-span-8 rounded-2xl bg-white border border-stone-200 shadow-sm overflow-hidden">
                  {products.length === 0 ? (
                    <div className="p-12 text-center text-stone-500">
                      <Package className="h-10 w-10 mx-auto text-stone-300 mb-2" />
                      <p className="font-semibold text-stone-800">
                        No products yet
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-stone-50 border-b border-stone-200 text-xs font-bold uppercase tracking-wider text-stone-600">
                            <th className="py-3.5 px-4">Product</th>
                            <th className="py-3.5 px-4">Price</th>
                            <th className="py-3.5 px-4">Cost</th>
                            <th className="py-3.5 px-4">Stock</th>
                            <th className="py-3.5 px-4">Batch</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200">
                          {products.map((product) => (
                            <tr
                              key={product.id}
                              className="hover:bg-stone-50/70"
                            >
                              <td className="py-3.5 px-4">
                                <p className="font-semibold text-stone-900">
                                  {product.name}
                                </p>
                                <p className="text-xs font-mono text-stone-500">
                                  /{product.slug}
                                </p>
                              </td>
                              <td className="py-3.5 px-4 font-bold text-[#1B4332] whitespace-nowrap">
                                {formatBDT(product.price)}
                              </td>
                              <td className="py-3.5 px-4 text-stone-600 whitespace-nowrap">
                                {formatBDT(product.costPrice)}
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <span
                                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                    product.stockQty > 10
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : product.stockQty > 0
                                        ? 'bg-amber-100 text-amber-800'
                                        : 'bg-red-100 text-red-800'
                                  }`}
                                >
                                  {product.stockQty} pcs
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-xs font-mono text-stone-600 whitespace-nowrap">
                                {product.batchNo || '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
