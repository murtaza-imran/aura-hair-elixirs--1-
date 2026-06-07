/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: 'growth' | 'nourishment' | 'scalp-care' | 'rejuvenation';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  volume: string; // e.g., "100ml / 3.4 fl. oz"
  description: string;
  shortDescription: string;
  benefits: string[];
  ingredients: string[];
  usage: string[];
  imageUrl: string;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarUrl: string;
}

export interface User {
  uid?: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  isAuthenticated: boolean;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shipping: ShippingDetails;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
}
