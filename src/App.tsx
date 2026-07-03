/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useStore } from './store';
import { PRODUCTS } from './data';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Filters from './components/sections/Filters';
import ProductCard from './components/ui/ProductCard';
import CartDrawer from './components/sections/CartDrawer';
import AuthModal from './components/sections/AuthModal';
import DetailView from './components/sections/DetailView';
import CheckoutView from './components/sections/CheckoutView';
import OrdersView from './components/sections/OrdersView';
import AdminDashboard from './components/sections/AdminDashboard';
import { Grid, SlidersHorizontal, ArrowUpDown, RefreshCw, Sparkles, Percent, Tag } from 'lucide-react';

export default function App() {
  const {
    page,
    setPage,
    products,
    selectedCategory,
    selectedBrands,
    priceRange,
    searchQuery,
    sortBy,
    setSortBy,
    resetFilters
  } = useStore();

  // Faux-async skeleton loading state representation
  const [fakeLoading, setFakeLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Trigger loading skeleton simulation whenever filter anchors shift to satisfy perceived performance directive!
  useEffect(() => {
    setFakeLoading(true);
    const handle = setTimeout(() => {
      setFakeLoading(false);
    }, 450); // perfect responsive delay
    
    // Auto-scroll to top on navigation or filters adjustment
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => clearTimeout(handle);
  }, [selectedCategory, selectedBrands, priceRange, searchQuery, sortBy, page]);

  // Filters logic matching state queries
  const filteredProducts = products.filter((p) => {
    // Category match
    if (selectedCategory !== 'all' && p.category !== selectedCategory) {
      return false;
    }
    
    // Brands matching
    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
      return false;
    }
    
    // Price checks
    if (p.basePrice < priceRange[0] || p.basePrice > priceRange[1]) {
      return false;
    }
    
    // Text search query matching
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(q);
      const descMatch = p.description.toLowerCase().includes(q);
      const brandMatch = p.brand.toLowerCase().includes(q);
      if (!nameMatch && !descMatch && !brandMatch) {
        return false;
      }
    }
    
    return true;
  });

  // Sort matching
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'low-high') {
      return a.basePrice - b.basePrice;
    }
    if (sortBy === 'high-low') {
      return b.basePrice - a.basePrice;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // standard featured sort
  });

  // Featured array of products for Home
  const featuredProducts = products.filter((p) => p.isFeatured);

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col justify-between text-slate-800">
      
      {/* Upper Complimentary Micro Ribbon Banner */}
      <div className="bg-[#1A1A18] text-slate-400 py-1.5 px-4 text-center border-b border-slate-800 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-widest uppercase font-bold text-white leading-none">
          <Sparkles size={11} className="text-[#C9956A]" />
          Complimentary Worldwide Express Dispatch on all orders over $150
        </span>
      </div>

      {/* Shared Layout Structure Header */}
      <Navbar />

      {/* Main Structural Body */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-1 w-full">
        
        {/* Dynamic navigation routing */}
        {page === 'home' && (
          <div className="space-y-16 animate-fade-in">
            {/* Landing Hero */}
            <Hero />

            {/* Featured Section Grid */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row items-baseline justify-between gap-1 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-sans text-2xl font-bold tracking-tight text-[#1A1A18]">Featured Masterpieces</h2>
                  <p className="font-sans text-xs text-slate-400 mt-1">Highly requested Drops, reviewed by engineering and utility teams.</p>
                </div>
                <button
                  id="home-view-all-featured"
                  onClick={() => { setPage('shop'); resetFilters(); }}
                  className="font-sans text-xs font-semibold text-[#C9956A] hover:underline"
                >
                  Explore Complete Edition
                </button>
              </div>

              {/* Grid of featured products */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    imageUrl={prod.images.find(img => img.isPrimary)?.url || prod.images[0]?.url}
                    altText={prod.images.find(img => img.isPrimary)?.altText || prod.images[0]?.altText || prod.name}
                    productName={prod.name}
                  />
                ))}
              </div>
            </section>

            {/* Editorial Showcase */}
            <section className="relative overflow-hidden rounded-2xl bg-[#1A1A18] text-white py-12 px-6 sm:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border border-slate-850">
              <div className="space-y-4 max-w-md">
                <span className="font-mono text-[9px] font-bold text-[#C9956A] uppercase tracking-widest bg-blue-500/10 px-2.5 py-1 rounded">TACTILE COMFORT</span>
                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight">Merino Wool Blankets &amp; Wraps</h3>
                <p className="font-sans text-xs sm:text-sm text-slate-350 leading-relaxed">
                  Australian pure wool extrafine spun yarn provides absolute body warmth while permitting extreme skin respirations. Pre-shrunk weave retains structured rectangular drapes.
                </p>
                <button
                  id="pdp-promo-cta-all"
                  onClick={() => {
                    useStore.getState().setSelectedCategory('apparel');
                    useStore.getState().setPage('shop');
                  }}
                  className="rounded-lg bg-[#C9956A] text-white font-sans text-xs font-bold py-2.5 px-5 hover:bg-blue-600 transition cursor-pointer"
                >
                  View Apparel Shells
                </button>
              </div>
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-800 shadow-md">
                <img
                  src="https://picsum.photos/seed/editorial/600/400"
                  alt="tactile merino process"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

          </div>
        )}

        {page === 'shop' && (
          <div className="space-y-8 animate-fade-in">
            {/* Header / Submenu banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <span className="font-mono text-[10px] uppercase text-[#C9956A] font-bold">KOVA PORTFOLIO</span>
                <h1 className="font-sans text-2xl font-extrabold tracking-tight text-[#1A1A18] capitalize">
                  {selectedCategory === 'all' ? 'All Curated Pieces' : `${selectedCategory} Edition`}
                </h1>
                <p className="font-sans text-xs text-slate-400 mt-1">
                  Filtering {sortedProducts.length} unique specimens conforming to criteria.
                </p>
              </div>

              {/* Sorting and mobile controls */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                {/* Mobile filters toggle */}
                <button
                  id="mobile-filters-drawer-toggle"
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  className="md:hidden flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 bg-white"
                >
                  <SlidersHorizontal size={14} />
                  Filters
                </button>

                {/* Sorter Dropdown menu */}
                <div className="relative flex items-center border border-slate-200 rounded-lg bg-white p-1.5">
                  <ArrowUpDown size={13} className="text-slate-400 mr-2 ml-1" />
                  <select
                    id="shop-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent font-sans text-xs font-semibold text-slate-705 focus:outline-none cursor-pointer pr-4"
                  >
                    <option value="featured">Featured Drops</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="rating">Top Rated Only</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Split layout: Sidebar left (3 cols), Grid right (9 cols) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Sticky Left filters pane on desktop */}
              <div className="hidden md:block md:col-span-3">
                <div className="sticky top-24">
                  <Filters />
                </div>
              </div>

              {/* Mobile Collapsible sidebar filters */}
              {showMobileFilters && (
                <div className="block md:hidden col-span-1 border-t border-slate-100 pt-3">
                  <Filters />
                </div>
              )}

              {/* Main product showcase grid */}
              <div className="md:col-span-9 space-y-4">
                
                {fakeLoading ? (
                  /* Loading Skeletons for Product Grid requested */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, index) => (
                      <div key={index} className="flex flex-col overflow-hidden rounded-xl border border-slate-50 bg-white p-4 space-y-4 animate-pulse">
                        <div className="aspect-[4/5] w-full rounded-lg bg-slate-100"></div>
                        <div className="h-4 w-1/4 rounded bg-slate-100"></div>
                        <div className="h-5 w-3/4 rounded bg-slate-100"></div>
                        <div className="h-4 w-1/2 rounded bg-slate-100"></div>
                        <div className="h-6 w-1/3 rounded bg-slate-100 pt-2"></div>
                      </div>
                    ))}
                  </div>
                ) : sortedProducts.length === 0 ? (
                  /* Zero Results Warning dynamic state */
                  <div className="text-center py-20 bg-white border border-slate-100 rounded-xl space-y-4">
                    <p className="font-sans text-sm text-slate-500">Zero specimens match your active search filters.</p>
                    <button
                      id="shop-zero-reset-btn"
                      onClick={resetFilters}
                      className="rounded-lg bg-[#1A1A18] hover:bg-[#C9956A] px-5 py-2 text-white font-semibold text-xs transition"
                    >
                      Clear Active Selection
                    </button>
                  </div>
                ) : (
                  /* Real Grid layout */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedProducts.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        imageUrl={prod.images.find(img => img.isPrimary)?.url || prod.images[0]?.url}
                        altText={prod.images.find(img => img.isPrimary)?.altText || prod.images[0]?.altText || prod.name}
                        productName={prod.name}
                      />
                    ))}
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

        {page === 'detail' && (
          <div className="animate-fade-in">
            <DetailView />
          </div>
        )}

        {page === 'checkout' && (
          <div className="animate-fade-in">
            <CheckoutView />
          </div>
        )}

        {page === 'orders' && (
          <div className="animate-fade-in">
            <OrdersView />
          </div>
        )}

        {page === 'admin' && (
          <div className="animate-fade-in">
            <AdminDashboard />
          </div>
        )}

      </main>

      {/* Shared Layout Structure Footer */}
      <Footer />

      {/* Sliding Sheet Drawer and Overlays */}
      <CartDrawer />
      <AuthModal />

    </div>
  );
}
