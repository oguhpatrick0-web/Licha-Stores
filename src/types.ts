/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductVariant {
  sku: string;
  color: string;
  size: string;
  stockQty: number;
  priceOverride?: number;
}

export interface Review {
  id: string;
  rating: number; // 1-5
  title: string;
  body: string;
  userName: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  brand: string;
  basePrice: number;
  compareAtPrice?: number;
  images: {
    url: string;
    altText?: string;
    isPrimary?: boolean;
  }[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  reviews?: Review[];
  features?: string[];
  specs?: Record<string, string>;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  itemCount?: number;
}

export interface CartItem {
  id: string; // SKU or product_variant id
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'admin';
}

export interface PromoCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderValue?: number;
}
