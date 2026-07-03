/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../../types';
import { useStore } from '../../store';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  imageUrl?: string;
  image_url?: string;
  altText?: string;
  alt_text?: string;
  productName?: string;
  product_name?: string;
}

export default function ProductCard({
  product,
  imageUrl,
  image_url,
  altText,
  alt_text,
  productName,
  product_name,
}: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart, setActiveProductId } = useStore();
  const [hovered, setHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showQuickSize, setShowQuickSize] = useState(false);

  const isFavorite = wishlist.includes(product.id);
  const discountPct = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.basePrice) / product.compareAtPrice) * 100)
    : 0;

  // Utilize the dynamic prop overrides
  const imgUrlOverride = imageUrl || image_url;
  const altTextOverride = altText || alt_text || product.name;
  const nameOverride = productName || product_name || product.name;

  // Primary image and optional secondary image for hover effect
  const primaryImg = imgUrlOverride || product.images.find(img => img.isPrimary)?.url || product.images[0]?.url;
  const secondaryImg = imgUrlOverride ? imgUrlOverride : (product.images[1]?.url || primaryImg);
  const activeImg = hovered ? secondaryImg : primaryImg;

  // Pick unique sizes for quick selection
  const availableSizes = Array.from(new Set(product.variants.map(v => v.size)));

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (availableSizes.length === 1 && availableSizes[0] === 'OS') {
      // If One Size, add directly
      const variant = product.variants[0];
      addToCart(product, variant, 1);
    } else {
      setShowQuickSize(prev => !prev);
    }
  };

  const selectSizeAndAdd = (size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const variant = product.variants.find(v => v.size === size);
    if (variant) {
      addToCart(product, variant, 1);
    }
    setShowQuickSize(false);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-none border border-slate-200 bg-white transition-all duration-300 hover:border-slate-400 hover:-translate-y-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setShowQuickSize(false);
      }}
    >
      {/* Visual Product Card Image Stage */}
      <div
        onClick={() => setActiveProductId(product.id)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50 cursor-pointer"
      >
        <Image
          src={activeImg}
          alt={altTextOverride}
          productName={nameOverride}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-750 ease-out group-hover:scale-103"
        />

        {/* Floating Heart Check Badge */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-none bg-white border border-slate-200 shadow-sm hover:bg-[#1A1A18] hover:text-white transition duration-205 cursor-pointer text-slate-500"
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={14} className={isFavorite ? "fill-rose-500 text-rose-500 hover:text-white" : ""} />
        </button>

        {/* Top-Left Status Labels */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          {product.isNew && (
            <span className="inline-block rounded-none bg-[#1A1A18] px-2 py-0.5 text-[9px] font-sans font-bold tracking-widest uppercase text-white">
              NEW DROP
            </span>
          )}
          {discountPct > 0 && (
            <span className="inline-block rounded-none bg-[#C9956A] px-2 py-0.5 text-[9px] font-sans font-bold tracking-widest uppercase text-white">
              -{discountPct}% OFF
            </span>
          )}
        </div>

        {/* Quick View and Action Overlay on Desktop Hover */}
        <div className="absolute inset-x-0 bottom-0 z-10 hidden p-3 md:flex flex-col gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/95 border-t border-slate-200">
          
          <button
            id={`quick-add-btn-${product.id}`}
            onClick={handleQuickAdd}
            className="flex w-full items-center justify-center gap-1.5 rounded-none bg-[#1A1A18] hover:bg-[#C9956A] py-2.5 text-center text-[10px] font-bold uppercase tracking-wider text-white transition-colors duration-200"
          >
            <ShoppingCart size={12} />
            Quick Add
          </button>

        </div>

        {/* Mobile Quick Add floating button */}
        <div className="absolute bottom-3 right-3 flex md:hidden z-10">
          <button
            id={`mobile-quick-add-${product.id}`}
            onClick={handleQuickAdd}
            className="flex h-9 w-9 items-center justify-center rounded-none bg-[#1A1A18] active:bg-[#C9956A] text-white border border-slate-700"
          >
            <ShoppingCart size={15} />
          </button>
        </div>

        {/* Size selection quick portal */}
        {showQuickSize && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1A1A18]/95 p-4 text-center backdrop-blur-xs animate-fade-in">
            <p className="font-sans text-xs font-bold text-white uppercase tracking-widest mb-3">Select Size</p>
            <div className="flex flex-wrap justify-center gap-1.5 max-w-[180px]">
              {availableSizes.map((size) => {
                const variant = product.variants.find(v => v.size === size);
                const isOutOfStock = variant ? variant.stockQty <= 0 : true;

                return (
                  <button
                    id={`quick-size-${product.id}-${size}`}
                    key={size}
                    disabled={isOutOfStock}
                    onClick={(e) => selectSizeAndAdd(size, e)}
                    className={`h-8 min-w-8 rounded-none font-mono text-xs border transition ${
                      isOutOfStock
                        ? 'border-slate-800 text-slate-600 cursor-not-allowed line-through'
                        : 'border-slate-700 bg-slate-900 text-white hover:bg-[#C9956A] hover:border-blue-500'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            <button
              id={`quick-size-close-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                setShowQuickSize(false);
              }}
              className="mt-4 font-mono text-[9px] text-[#C9956A] hover:text-white uppercase tracking-widest cursor-pointer"
            >
              [ Cancel ]
            </button>
          </div>
        )}

      </div>

      {/* Product Card Details */}
      <div className="flex flex-1 flex-col p-4 bg-white">
        
        {/* Brand Tag */}
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">
          {product.brand}
        </span>

        {/* Product Title */}
        <h3
          onClick={() => setActiveProductId(product.id)}
          className="mt-1 font-sans text-sm font-semibold text-[#1A1A18] hover:text-[#C9956A] transition line-clamp-1 cursor-pointer"
        >
          {product.name}
        </h3>

        {/* Brief review summary lines */}
        <div className="mt-1.5 flex items-center gap-1 text-amber-500">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-slate-200'}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] text-slate-400">({product.reviewCount})</span>
        </div>

        {/* Price & Compare-At Markup */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-sans text-sm font-bold text-[#1A1A18]">
            ${product.basePrice}
          </span>
          {product.compareAtPrice && (
            <span className="font-sans text-xs text-slate-400 line-through">
              ${product.compareAtPrice}
            </span>
          )}
        </div>

      </div>

    </div>
  );
}
