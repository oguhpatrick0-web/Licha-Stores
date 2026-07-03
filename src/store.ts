/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { CartItem, Product, ProductVariant, User, PromoCode } from './types';
import { PROMO_CODES, PRODUCTS } from './data';

export interface Order {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  date: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    zip: string;
  };
  status?: 'pending' | 'shipped' | 'cancelled';
}

interface AppState {
  // Navigation
  page: 'home' | 'shop' | 'detail' | 'checkout' | 'orders' | 'admin';
  activeProductId: string | null;
  
  // Dynamic Products List
  products: Product[];
  
  // Local Cart State
  cart: CartItem[];
  promoApplied: PromoCode | null;
  promoError: string | null;
  
  // Wishlist
  wishlist: string[]; // array of product IDs
  
  // Auth
  user: User | null;
  isAuthModalOpen: boolean;
  authMode: 'login' | 'register';
  
  // App UI
  isCartDrawerOpen: boolean;
  
  // Filters for Shop Page
  searchQuery: string;
  selectedCategory: string; // 'all' or specific slug
  selectedBrands: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'low-high' | 'high-low' | 'rating';
  
  // Past Orders Simulator
  orders: Order[];

  // Actions
  setPage: (page: 'home' | 'shop' | 'detail' | 'checkout' | 'orders' | 'admin') => void;
  setActiveProductId: (id: string | null) => void;
  
  // Product CRUD Actions
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;
  
  // Cart Actions
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateCartQty: (sku: string, quantity: number) => void;
  removeFromCart: (sku: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  
  // Auth Actions
  setAuthModalOpen: (open: boolean, mode?: 'login' | 'register') => void;
  login: (user: User) => void;
  logout: () => void;
  
  // UI Actions
  setCartDrawerOpen: (open: boolean) => void;
  
  // Filter Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  toggleBrand: (brand: string) => void;
  setPriceRange: (range: [number, number]) => void;
  resetFilters: () => void;
  setSortBy: (sortBy: 'featured' | 'low-high' | 'high-low' | 'rating') => void;

  // Order Actions
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderNumber: string, status: 'pending' | 'shipped' | 'cancelled') => void;
}

// Load initial cart and wishlist from localStorage if available
const getInitialCart = (): CartItem[] => {
  try {
    const saved = localStorage.getItem('kova_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const getInitialWishlist = (): string[] => {
  try {
    const saved = localStorage.getItem('kova_wishlist');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const getInitialUser = (): User | null => {
  try {
    const saved = localStorage.getItem('kova_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const getInitialProducts = (): Product[] => {
  try {
    const saved = localStorage.getItem('kova_products');
    if (saved) {
      const parsed = JSON.parse(saved) as Product[];
      // Check if we need to upgrade to include the expanded premium brands (e.g., Swarovski is prod-14)
      const hasExpandedBrands = parsed.some(p => p.id === 'prod-14');
      if (!hasExpandedBrands) {
        localStorage.setItem('kova_products', JSON.stringify(PRODUCTS));
        return PRODUCTS;
      }
      return parsed;
    }
    return PRODUCTS;
  } catch {
    return PRODUCTS;
  }
};

const getInitialOrders = (): Order[] => {
  try {
    const saved = localStorage.getItem('kova_orders');
    if (saved) return JSON.parse(saved);
  } catch {}
  
  return [
    {
      orderNumber: 'KV-4091',
      items: [
        {
          id: 'TRENCH-NVY-M',
          product: PRODUCTS[0],
          variant: PRODUCTS[0].variants[1],
          quantity: 1
        }
      ],
      subtotal: 520,
      discount: 0,
      total: 520,
      date: '2026-06-14T10:30:00Z',
      shippingAddress: {
        firstName: 'Marcus',
        lastName: 'Vance',
        address: '742 Evergreen Terrace',
        city: 'Springfield',
        zip: '97477'
      },
      status: 'pending'
    },
    {
      orderNumber: 'KV-3912',
      items: [
        {
          id: 'AERO-WHT-9',
          product: PRODUCTS[2] || PRODUCTS[0],
          variant: (PRODUCTS[2] || PRODUCTS[0]).variants[0],
          quantity: 2
        }
      ],
      subtotal: 580,
      discount: 50,
      total: 530,
      date: '2026-06-12T15:45:00Z',
      shippingAddress: {
        firstName: 'Elena',
        lastName: 'Rostova',
        address: '14 Avenue de l’Opéra',
        city: 'Paris',
        zip: '75001'
      },
      status: 'shipped'
    },
    {
      orderNumber: 'KV-3844',
      items: [
        {
          id: 'CARBON-WAL-01',
          product: PRODUCTS[6] || PRODUCTS[0],
          variant: (PRODUCTS[6] || PRODUCTS[0]).variants[0],
          quantity: 1
        }
      ],
      subtotal: 120,
      discount: 0,
      total: 120,
      date: '2026-06-10T09:15:00Z',
      shippingAddress: {
        firstName: 'Hiroshi',
        lastName: 'Tanaka',
        address: '5-1-1 Roppongi',
        city: 'Tokyo',
        zip: '106-0032'
      },
      status: 'shipped'
    },
    {
      orderNumber: 'KV-3560',
      items: [
        {
          id: 'TRENCH-NVY-S',
          product: PRODUCTS[0],
          variant: PRODUCTS[0].variants[0],
          quantity: 2
        }
      ],
      subtotal: 1040,
      discount: 100,
      total: 940,
      date: '2026-06-05T18:20:00Z',
      shippingAddress: {
        firstName: 'Amara',
        lastName: 'Okonkwo',
        address: '24 Alfred Rewane Rd',
        city: 'Lagos',
        zip: '101233'
      },
      status: 'cancelled'
    }
  ];
};

export const useStore = create<AppState>((set, get) => ({
  // Initialization state
  page: 'home',
  activeProductId: null,
  products: getInitialProducts(),
  cart: getInitialCart(),
  promoApplied: null,
  promoError: null,
  wishlist: getInitialWishlist(),
  user: getInitialUser(),
  isAuthModalOpen: false,
  authMode: 'login',
  isCartDrawerOpen: false,
  searchQuery: '',
  selectedCategory: 'all',
  selectedBrands: [],
  priceRange: [0, 600],
  sortBy: 'featured',
  orders: getInitialOrders(),

  setPage: (page) => {
    // Role admin check for protection
    if (page === 'admin') {
      const user = get().user;
      if (!user || user.role !== 'admin') {
        // Redirect to home if user is not an admin
        set({ page: 'home' });
        // Set dynamic state to flag an access forbidden state or trigger auth model
        // We will show a warning banner in app level or open auth as register/login
        alert('403 Forbidden: You do not have permission to access the Licha Stores Admin Portal. Please sign in with an Authorized Admin role.');
        return;
      }
    }
    set({ page });
  },

  setActiveProductId: (id) => {
    set({ activeProductId: id });
    if (id) {
      set({ page: 'detail' });
    }
  },

  // Admin Actions
  addProduct: (product) => {
    const nextProducts = [...get().products, product];
    localStorage.setItem('kova_products', JSON.stringify(nextProducts));
    set({ products: nextProducts });
  },

  updateProduct: (product) => {
    const nextProducts = get().products.map((p) => (p.id === product.id ? product : p));
    localStorage.setItem('kova_products', JSON.stringify(nextProducts));
    set({ products: nextProducts });
  },

  deleteProduct: (id) => {
    const nextProducts = get().products.filter((p) => p.id !== id);
    localStorage.setItem('kova_products', JSON.stringify(nextProducts));
    set({ products: nextProducts });
  },

  resetCatalog: () => {
    localStorage.setItem('kova_products', JSON.stringify(PRODUCTS));
    set({ products: PRODUCTS });
  },

  // Cart Management
  addToCart: (product, variant, quantity = 1) => {
    const { cart } = get();
    const existing = cart.find((item) => item.variant.sku === variant.sku);
    
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map((item) =>
        item.variant.sku === variant.sku
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [...cart, { id: variant.sku, product, variant, quantity }];
    }
    
    localStorage.setItem('kova_cart', JSON.stringify(newCart));
    set({ cart: newCart, isCartDrawerOpen: true });
  },

  updateCartQty: (sku, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(sku);
      return;
    }
    const { cart } = get();
    const newCart = cart.map((item) =>
      item.variant.sku === sku ? { ...item, quantity } : item
    );
    localStorage.setItem('kova_cart', JSON.stringify(newCart));
    set({ cart: newCart });
  },

  removeFromCart: (sku) => {
    const { cart } = get();
    const newCart = cart.filter((item) => item.variant.sku !== sku);
    localStorage.setItem('kova_cart', JSON.stringify(newCart));
    set({ cart: newCart });
  },

  clearCart: () => {
    localStorage.removeItem('kova_cart');
    set({ cart: [], promoApplied: null, promoError: null });
  },

  applyPromo: (code) => {
    const matched = PROMO_CODES.find((p) => p.code.toUpperCase() === code.trim().toUpperCase());
    if (!matched) {
      set({ promoError: 'Invalid promotion code' });
      return false;
    }
    
    // Check min order value
    if (matched.minOrderValue) {
      const subtotal = get().cart.reduce((acc, item) => acc + (item.variant.priceOverride || item.product.basePrice) * item.quantity, 0);
      if (subtotal < matched.minOrderValue) {
        set({ promoError: `This code requires a minimum purchase of $${matched.minOrderValue}` });
        return false;
      }
    }

    set({ promoApplied: matched, promoError: null });
    return true;
  },

  removePromo: () => set({ promoApplied: null, promoError: null }),

  // Wishlist
  toggleWishlist: (productId) => {
    const { wishlist } = get();
    const exists = wishlist.includes(productId);
    const newWishlist = exists
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];
      
    localStorage.setItem('kova_wishlist', JSON.stringify(newWishlist));
    set({ wishlist: newWishlist });
  },

  // Auth
  setAuthModalOpen: (open, mode = 'login') => set({ isAuthModalOpen: open, authMode: mode }),
  
  login: (user) => {
    localStorage.setItem('kova_user', JSON.stringify(user));
    set({ user, isAuthModalOpen: false });
  },

  logout: () => {
    localStorage.removeItem('kova_user');
    set({ user: null, page: 'home' });
  },

  // UI
  setCartDrawerOpen: (open) => set({ isCartDrawerOpen: open }),

  // Filters
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory, page: 'shop' }),
  
  toggleBrand: (brand) => {
    const { selectedBrands } = get();
    const newBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    set({ selectedBrands: newBrands });
  },

  setPriceRange: (priceRange) => set({ priceRange }),
  
  resetFilters: () => set({
    searchQuery: '',
    selectedCategory: 'all',
    selectedBrands: [],
    priceRange: [0, 600],
    sortBy: 'featured'
  }),

  setSortBy: (sortBy) => set({ sortBy }),

  addOrder: (order) => {
    const orderWithStatus: Order = { ...order, status: order.status || 'pending' };
    const nextOrders = [orderWithStatus, ...get().orders];
    localStorage.setItem('kova_orders', JSON.stringify(nextOrders));
    set({ orders: nextOrders });
  },

  updateOrderStatus: (orderNumber, status) => {
    const nextOrders = get().orders.map((o) =>
      o.orderNumber === orderNumber ? { ...o, status } : o
    );
    localStorage.setItem('kova_orders', JSON.stringify(nextOrders));
    set({ orders: nextOrders });
  }
}));
