import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export type OrderStatus =
  | 'PENDING_CONFIRMATION'
  | 'AI_CONFIRMED'
  | 'HUMAN_CONFIRMED'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED'
  | 'UNREACHABLE';

export const ORDER_STATUSES: OrderStatus[] = [
  'PENDING_CONFIRMATION',
  'AI_CONFIRMED',
  'HUMAN_CONFIRMED',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'RETURNED',
  'UNREACHABLE',
];

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  costPrice: number;
  stockQty: number;
  batchNo: string | null;
  expiryDate: string | null;
  isCombo: boolean;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  product?: Product;
}

export interface AICallLog {
  id: string;
  orderId: string;
  amberitCallId: string | null;
  status: string;
  audioUrl: string | null;
  transcriptBn: string | null;
  summary: string | null;
  transferredToAgentId: string | null;
  durationSeconds: number;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  deliveryCharge: number;
  status: OrderStatus;
  fraudRiskScore: number;
  courierName: string | null;
  trackingCode: string | null;
  note: string | null;
  items: OrderItem[];
  callLogs: AICallLog[];
  createdAt: string;
  updatedAt: string;
}

export interface IncompleteOrderCartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface IncompleteOrder {
  id: string;
  customerName: string | null;
  customerPhone: string;
  shippingAddress: string | null;
  cartItemsJson: IncompleteOrderCartItem[] | unknown;
  isRecovered: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
