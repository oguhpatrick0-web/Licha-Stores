/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../store';
import { ShoppingBag, Search, User, Heart, Menu, X, Sparkles, LogOut, Package2, Shield, ShoppingCart } from 'lucide-react';
import { CATEGORIES } from '../../data';

export default function Navbar() {
  const {
    page,
    setPage,
    cart,
    wishlist,
    user,
    setAuthModalOpen,
    setCartDrawerOpen,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    logout
  } = useStore();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    }
    if (isProfileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileDropdownOpen]);

  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleCategoryClick = (catSlug: string) => {
    setSelectedCategory(catSlug);
    setPage('shop');
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    setPage('home');
    setIsMobileMenuOpen(false);
  };

  const handleWishlistClick = () => {
    // Navigate to shop and reset main categories so user can view all, but with visual aid
    setSelectedCategory('all');
    setPage('shop');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-250 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Hamburger Menu Toggle */}
        <button
          id="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="rounded-md p-1.5 text-slate-700 hover:bg-slate-50 md:hidden transition"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={22} className="text-[#1A1A18]" /> : <Menu size={22} className="text-[#1A1A18]" />}
        </button>

        {/* Brand Logo - Geometric & Bold */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick}>
          <ShoppingCart className="text-[#C9956A]" size={24} />
          <span className="font-sans text-2xl font-black tracking-tighter text-[#1A1A18] select-none">
            Licha Stores
          </span>
        </div>

        {/* Desktop Category Navigation - Uppercase tracking-widest */}
        <nav className="hidden md:flex items-center space-x-8">
          <button
            id="nav-link-home"
            onClick={() => setPage('home')}
            className={`font-sans text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
              page === 'home'
                ? 'text-[#C9956A] border-b-2 border-[#C9956A] pb-1 pt-0.5'
                : 'text-slate-500 hover:text-[#1A1A18] pb-1 pt-0.5 border-b-2 border-transparent'
            }`}
          >
            Home
          </button>
          <button
            id="nav-link-shop-all"
            onClick={() => handleCategoryClick('all')}
            className={`font-sans text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
              page === 'shop' && selectedCategory === 'all'
                ? 'text-[#C9956A] border-b-2 border-[#C9956A] pb-1 pt-0.5'
                : 'text-slate-500 hover:text-[#1A1A18] pb-1 pt-0.5 border-b-2 border-transparent'
            }`}
          >
            Shop All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              id={`nav-link-${cat.slug}`}
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className={`font-sans text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                page === 'shop' && selectedCategory === cat.slug
                  ? 'text-[#C9956A] border-b-2 border-[#C9956A] pb-1 pt-0.5'
                  : 'text-slate-500 hover:text-[#1A1A18] pb-1 pt-0.5 border-b-2 border-transparent'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </nav>

        {/* Interactive Accessories Menu */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Quick Search */}
          <div className="relative flex items-center">
            {showSearchInput || searchQuery ? (
              <div className="flex items-center border-b border-slate-200 py-1 transition-all duration-300 w-36 sm:w-48 lg:w-64">
                <input
                  id="navbar-search-input"
                  type="text"
                  placeholder="Search catalog..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (page !== 'shop') setPage('shop');
                  }}
                  className="w-full bg-transparent font-sans text-xs focus:outline-none text-slate-800"
                  autoFocus
                />
                <button
                  id="navbar-clear-search-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setShowSearchInput(false);
                  }}
                  className="text-slate-400 hover:text-slate-700 p-0.5"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button
                id="navbar-search-trigger"
                onClick={() => setShowSearchInput(true)}
                className="rounded-full p-2 text-slate-600 hover:bg-slate-50 hover:text-[#1A1A18] transition cursor-pointer"
                aria-label="Search Catalog"
              >
                <Search size={20} />
              </button>
            )}
          </div>

          {/* Wishlist Icon */}
          <button
            id="navbar-wishlist-btn"
            onClick={handleWishlistClick}
            className="relative rounded-full p-2 text-slate-600 hover:bg-slate-50 hover:text-rose-500 transition cursor-pointer"
            aria-label="Wishlist"
          >
            <Heart size={20} className={wishlist.length > 0 ? 'fill-rose-500 text-rose-500' : ''} />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            id="navbar-cart-btn"
            onClick={() => setCartDrawerOpen(true)}
            className="relative rounded-full p-2 text-slate-600 hover:bg-slate-50 hover:text-[#C9956A] transition cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C9956A] text-[9px] font-bold text-white animate-pulse">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* User Sign In Profile */}
          {user ? (
            <div className="flex items-center space-x-1 pl-1">
              {/* If user logged in */}
              <button
                id="navbar-orders-btn"
                onClick={() => setPage('orders')}
                className="hidden lg:flex items-center gap-1 text-[11px] font-mono tracking-wider uppercase text-slate-500 hover:text-[#1A1A18] transition border border-slate-100 px-2 py-1 rounded"
              >
                <Package2 size={13} />
                Orders
              </button>
              {user.role === 'admin' && (
                <button
                  id="navbar-admin-btn"
                  onClick={() => setPage('admin')}
                  className="hidden lg:flex items-center gap-1 text-[11px] font-mono tracking-wider uppercase text-[#C9956A] hover:text-[#1A1A18] transition border border-[#C9956A]/25 px-2 py-1 rounded bg-[#C9956A]/5 font-bold"
                >
                  <Shield size={13} />
                  Admin
                </button>
              )}
              <div className="relative" ref={profileDropdownRef}>
                <button
                  id="navbar-profile-btn"
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-[#1A1A18] hover:bg-slate-200 transition cursor-pointer"
                >
                  {user.firstName[0]}{user.lastName[0]}
                </button>
                {/* Micro dropdown */}
                <div className={`absolute right-0 top-full mt-1 w-44 rounded-md border border-slate-100 bg-white p-2 shadow-lg transition-all z-50 ${isProfileDropdownOpen ? 'block' : 'hidden'}`}>
                  <div className="px-2 py-1.5 border-b border-slate-50">
                    <p className="text-xs font-bold text-slate-800 truncate">{user.firstName} {user.lastName}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                  </div>
                  {user.role === 'admin' && (
                    <button
                      id="dropdown-admin-btn"
                      onClick={() => {
                        setPage('admin');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="flex w-full items-center gap-2 px-2 py-1.5 text-xs text-[#C9956A] hover:bg-blue-50 font-bold rounded transition text-left mt-1 cursor-pointer"
                    >
                      <Shield size={14} /> Admin Portal
                    </button>
                  )}
                  <button
                    id="dropdown-orders-btn"
                    onClick={() => {
                      setPage('orders');
                      setIsProfileDropdownOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-50 rounded transition text-left mt-1 cursor-pointer"
                  >
                    <Package2 size={14} /> My Orders
                  </button>
                  <button
                    id="dropdown-logout-btn"
                    onClick={() => {
                      logout();
                      setIsProfileDropdownOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-2 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded transition text-left mt-1 cursor-pointer"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              id="navbar-login-btn"
              onClick={() => setAuthModalOpen(true, 'login')}
              className="flex items-center justify-center rounded-full p-2 text-slate-600 hover:bg-slate-50 hover:text-[#1A1A18] transition"
              aria-label="Sign In"
            >
              <User size={20} />
            </button>
          )}

        </div>
      </div>

      {/* Mobile Drawer-style overlay Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden animate-fade-in">
          <div className="space-y-3">
            <button
              id="mobile-nav-home"
              onClick={() => {
                setPage('home');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full py-2 text-left font-sans text-sm font-medium text-slate-700 hover:text-[#C9956A]"
            >
              Home
            </button>
            <button
              id="mobile-nav-shop-all"
              onClick={() => handleCategoryClick('all')}
              className="block w-full py-2 text-left font-sans text-sm font-medium text-slate-700 hover:text-[#C9956A]"
            >
              Shop All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                id={`mobile-nav-${cat.slug}`}
                key={cat.id}
                onClick={() => handleCategoryClick(cat.slug)}
                className="block w-full py-2 text-left font-sans text-sm font-medium text-slate-50 hover:text-[#C9956A] capitalize"
              >
                {cat.name}
              </button>
            ))}
            {user ? (
              <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
                <div className="text-xs text-slate-400 font-mono">Signed in as {user.email}</div>
                {user.role === 'admin' && (
                  <button
                    id="mobile-nav-admin"
                    onClick={() => {
                      setPage('admin');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 text-sm font-bold text-[#C9956A] hover:text-blue-700"
                  >
                    Shield: Admin Portal
                  </button>
                )}
                <button
                  id="mobile-nav-orders"
                  onClick={() => {
                    setPage('orders');
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 text-sm font-medium text-slate-700 hover:text-[#C9956A]"
                >
                  My Orders
                </button>
                <button
                  id="mobile-nav-logout"
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 text-sm font-medium text-rose-500 hover:text-rose-700 font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="mobile-nav-login"
                onClick={() => {
                  setAuthModalOpen(true, 'login');
                  setIsMobileMenuOpen(false);
                }}
                className="mt-2 flex w-full items-center justify-center rounded-lg bg-[#1A1A18] py-2 text-center font-sans text-xs font-bold text-white hover:bg-slate-800 transition"
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
