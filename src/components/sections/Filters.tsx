/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useStore } from '../../store';
import { CATEGORIES, PRODUCTS } from '../../data';
import { RotateCw, Check, Percent, Filter, DollarSign } from 'lucide-react';

export default function Filters() {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedBrands,
    toggleBrand,
    priceRange,
    setPriceRange,
    resetFilters,
  } = useStore();

  // Accumulate all unique brands in the catalog
  const allBrands = Array.from(new Set(PRODUCTS.map((p) => p.brand)));

  return (
    <div className="space-y-8 bg-white p-6 rounded-xl border border-slate-100">
      
      {/* Title & Instant Reset */}
      <div className="flex items-center justify-between border-b border-slate-150 pb-4">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-[#1A1A18]" />
          <h3 className="font-sans text-sm font-bold text-[#1A1A18] uppercase tracking-wider">Filters</h3>
        </div>
        <button
          id="filters-reset-btn"
          onClick={resetFilters}
          className="flex items-center gap-1 font-mono text-[10px] text-slate-400 hover:text-[#C9956A] transition uppercase font-semibold cursor-pointer"
        >
          <RotateCw size={10} />
          Reset All
        </button>
      </div>

      {/* Category Selection Filter */}
      <div className="space-y-3">
        <h4 className="font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">Collections</h4>
        <div className="flex flex-col gap-1.5">
          <button
            id="filter-cat-all"
            onClick={() => setSelectedCategory('all')}
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-left font-sans text-xs transition cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1A1A18]/5 text-[#C9956A] font-bold'
                : 'text-slate-650 hover:bg-slate-50'
            }`}
          >
            <span>All Categories</span>
            <span className="font-mono text-[10px] text-slate-400">{PRODUCTS.length}</span>
          </button>
          
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <button
                id={`filter-cat-${cat.slug}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-left font-sans text-xs capitalize transition cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#1A1A18]/5 text-[#C9956A] font-bold'
                    : 'text-slate-650 hover:bg-slate-50'
                }`}
              >
                <span>{cat.name}</span>
                <span className="font-mono text-[10px] text-slate-400">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Selection Checklist */}
      <div className="space-y-3 pt-2">
        <h4 className="font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">Architecture (Brands)</h4>
        <div className="flex flex-col gap-2">
          {allBrands.map((brand) => {
            const isChecked = selectedBrands.includes(brand);
            return (
              <label
                id={`brand-label-${brand.toLowerCase().replace(/\s+/g, '-')}`}
                key={brand}
                className="flex items-center gap-2.5 cursor-pointer text-slate-650 hover:text-[#1A1A18] transition text-xs select-none"
              >
                <div className="relative">
                  <input
                    id={`filter-brand-checkbox-${brand.toLowerCase().replace(/\s+/g, '-')}`}
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleBrand(brand)}
                    className="sr-only"
                  />
                  <div className={`flex h-4 w-4 items-center justify-center rounded border transition ${
                    isChecked
                      ? 'border-[#C9956A] bg-[#C9956A] text-white'
                      : 'border-slate-350 bg-white hover:border-slate-455'
                  }`}>
                    {isChecked && <Check size={11} strokeWidth={3} />}
                  </div>
                </div>
                <span className="font-sans text-xs font-medium">{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider & Input Form */}
      <div className="space-y-4 pt-2">
        <div className="flex justify-between items-baseline">
          <h4 className="font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">Price Bounds</h4>
          <span className="font-mono text-[10px] font-bold text-[#C9956A] bg-blue-50 px-2 py-0.5 rounded">
            ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>

        <div className="space-y-2">
          <input
            id="filter-price-range-slider"
            type="range"
            min="0"
            max="600"
            step="10"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-ew-resize accent-[#C9956A]"
          />
          
          <div className="flex items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <span className="absolute left-2.5 text-slate-400 text-xs">$</span>
              <input
                id="filter-price-min-input"
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Math.max(0, parseInt(e.target.value) || 0), priceRange[1]])}
                className="w-full rounded-md border border-slate-200 bg-white py-1 pl-6 pr-2 font-mono text-xs text-slate-700 focus:border-[#C9956A] focus:outline-none"
                placeholder="Min"
              />
            </div>
            <span className="text-slate-300 font-mono text-xs">to</span>
            <div className="relative flex-1 flex items-center">
              <span className="absolute left-2.5 text-slate-400 text-xs">$</span>
              <input
                id="filter-price-max-input"
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Math.max(0, parseInt(e.target.value) || 600)])}
                className="w-full rounded-md border border-slate-200 bg-white py-1 pl-6 pr-2 font-mono text-xs text-slate-700 focus:border-[#C9956A] focus:outline-none"
                placeholder="Max"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Promotion banner inside filters */}
      <div className="rounded-lg bg-[#2A2A26] p-4 border border-slate-800 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[#C9956A] opacity-5"></div>
        <Percent size={20} className="mx-auto text-[#C9956A] mb-2" />
        <p className="font-mono text-[9px] font-bold text-[#C9956A] uppercase tracking-wider">Limited Offer</p>
        <p className="font-sans text-xs font-bold text-white mt-1">Use Code: LICHAWELCOME</p>
        <p className="font-sans text-[10px] text-slate-400 mt-1">Get 15% discount off your first order today.</p>
      </div>

    </div>
  );
}
