/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { useStore } from '../../store';
import { PRODUCTS } from '../../data';
import { Star, Shield, ArrowLeft, Plus, Minus, ShoppingBag, Eye, Heart, Truck, Check, Share2, Info } from 'lucide-react';
import { Review } from '../../types';
import Image from 'next/image';

export default function DetailView() {
  const {
    activeProductId,
    setPage,
    addToCart,
    wishlist,
    toggleWishlist
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === activeProductId);

  if (!product) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="font-sans text-sm text-slate-500">Selected product catalog context was lost.</p>
        <button
          onClick={() => setPage('shop')}
          className="rounded-lg bg-[#1A1A18] px-5 py-2 text-white font-semibold text-xs"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  // Gallery view state
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: 'none' });

  // Specs Tab state
  const [activeTab, setActiveTab] = useState<'features' | 'specs' | 'shipping'>('features');

  // Variations Selection State
  const colors = Array.from(new Set(product.variants.map((v) => v.color)));
  const sizes = Array.from(new Set(product.variants.map((v) => v.size)));

  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  
  // Custom Reviews State
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews || []);
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Social share simulator tooltip
  const [copiedLink, setCopiedLink] = useState(false);

  // Magnifying Zoom coordinates calculator
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${product.images[activeImgIndex]?.url})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%' // double the size for lens magnification
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const activeVariant = product.variants.find(
    (v) => v.color === selectedColor && v.size === selectedSize
  ) || product.variants[0];

  const handleAddToCart = () => {
    if (activeVariant) {
      addToCart(product, activeVariant, quantity);
    }
  };

  const handleShare = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePublishReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newTitle.trim() || !newBody.trim()) return;

    const published: Review = {
      id: `rev-gen-${Date.now()}`,
      rating: newRating,
      title: newTitle,
      body: newBody,
      userName: newUserName,
      date: new Date().toISOString().split('T')[0],
      verified: true
    };

    setReviewsList([published, ...reviewsList]);
    setNewUserName('');
    setNewTitle('');
    setNewBody('');
    setReviewSubmitted(true);
  };

  // Pick some related products (same category, excluding the active one)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const isFavorite = wishlist.includes(product.id);

  return (
    <div className="space-y-12 pb-16">
      
      {/* Return Navigation Anchor */}
      <div className="flex items-center justify-between">
        <button
          id="pdp-back-btn"
          onClick={() => setPage('shop')}
          className="flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-500 hover:text-[#1A1A18] transition cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Catalog
        </button>

        <div className="flex gap-2">
          {/* Share anchor */}
          <button
            id="pdp-share-btn"
            onClick={handleShare}
            className="relative flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 hover:bg-slate-50 text-slate-600 transition"
            aria-label="Share URL"
          >
            <Share2 size={15} />
            {copiedLink && (
              <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 text-[9px] font-mono font-bold text-white bg-[#1A1A18] px-2 py-0.5 rounded whitespace-nowrap shadow animate-fade-in">
                Link Copied!
              </span>
            )}
          </button>

          {/* Add to wishlist */}
          <button
            id="pdp-favorite-btn"
            onClick={() => toggleWishlist(product.id)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 hover:bg-slate-50 text-slate-650 hover:text-rose-500 transition"
          >
            <Heart size={15} className={isFavorite ? 'fill-rose-500 text-rose-500 border-none' : ''} />
          </button>
        </div>
      </div>

      {/* Main Container Stage splits into Gallery and Product Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Gallery Panel (Takes 6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Interactive Magnified Zoom Area */}
          <div
            id="pdp-interactive-lens"
            ref={imageContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50 cursor-crosshair group"
          >
            <Image
              src={product.images[activeImgIndex]?.url}
              alt={product.images[activeImgIndex]?.altText || product.name}
              productName={product.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />

            {/* Float rating tag on image */}
            <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-md border border-slate-100 flex items-center gap-1 font-mono text-[10px] font-bold text-[#1A1A18]">
              <Star size={11} className="fill-amber-500 text-amber-500" />
              {product.rating} / 5.0
            </span>

            {/* Mathematical Magnifying Lens Portal */}
            <div
              id="magnifying-lens"
              className="absolute right-0 bottom-0 pointer-events-none rounded-lg border-2 border-white/60 shadow-lg"
              style={{
                ...zoomStyle,
                width: '180px',
                height: '180px',
                position: 'fixed',
                transform: 'translate(-50%, -100%)',
                zIndex: 40,
                backgroundColor: '#F7F5F0',
                borderRadius: '50%'
              }}
            ></div>
          </div>

          {/* Thumbnails Row */}
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  id={`pdp-thumbnail-${idx}`}
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg border bg-slate-50 transition cursor-pointer ${
                    activeImgIndex === idx
                      ? 'border-[#C9956A] shadow'
                      : 'border-slate-200 hover:border-slate-350'
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.altText || `View details ${idx + 1}`}
                    productName={`${product.name} Details`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Product Purchase Specifications (Takes 6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          <div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">
              {product.brand}
            </span>
            <h1 className="mt-1 font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A1A18]">
              {product.name}
            </h1>
            
            {/* Review aggregations */}
            <div className="mt-2 flex items-center gap-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-slate-250'}
                  />
                ))}
              </div>
              <span className="font-sans text-xs text-slate-500">
                {product.rating} ({reviewsList.length} feedback reviews)
              </span>
            </div>
          </div>

          {/* Pricing area */}
          <div className="flex items-baseline gap-3 border-y border-slate-100 py-3 bg-slate-50/50 px-4 rounded-lg">
            <span className="font-sans text-2xl font-black text-[#1A1A18]">
              ${product.basePrice}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="font-sans text-sm text-slate-400 line-through">
                  ${product.compareAtPrice}
                </span>
                <span className="font-mono text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded">
                  SAVE ${product.compareAtPrice - product.basePrice}
                </span>
              </>
            )}
          </div>

          {/* Brief Overview Description */}
          <p className="font-sans text-xs sm:text-sm text-slate-650 leading-relaxed">
            {product.description}
          </p>

          {/* COLOR variation swatches */}
          {colors.length > 0 && colors[0] !== '' && (
            <div className="space-y-2">
              <label className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                Variant Shell Color: <span className="text-[#1A1A18] font-bold">{selectedColor}</span>
              </label>
              <div className="flex gap-2">
                {colors.map((col) => {
                  const isSelected = selectedColor === col;
                  return (
                    <button
                      id={`pdp-color-swatch-${col.toLowerCase().replace(/\s+/g, '-')}`}
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`h-7 px-3 rounded-md font-sans text-xs border transition cursor-pointer ${
                        isSelected
                          ? 'border-[#C9956A] bg-[#1A1A18] text-white font-semibold'
                          : 'border-slate-205 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SIZES variation selectors */}
          {sizes.length > 0 && !(sizes.length === 1 && sizes[0] === 'OS') && (
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  Available Architectural Size: <span className="text-[#1A1A18] font-bold">{selectedSize}</span>
                </label>
                <a href="#" className="font-mono text-[9px] text-[#C9956A] hover:underline font-bold">Size Guide</a>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  const itemInStock = product.variants.find(
                    (v) => v.color === selectedColor && v.size === size
                  )?.stockQty || 0;

                  return (
                    <button
                      id={`pdp-size-btn-${size}`}
                      key={size}
                      disabled={itemInStock <= 0}
                      onClick={() => setSelectedSize(size)}
                      className={`h-9 min-w-9 rounded-md font-mono text-xs border flex items-center justify-center transition cursor-pointer ${
                        itemInStock <= 0
                          ? 'border-slate-100 text-slate-300 line-through cursor-not-allowed'
                          : isSelected
                          ? 'border-[#C9956A] bg-[#C9956A] text-white font-extrabold shadow-sm'
                          : 'border-slate-205 bg-white hover:border-slate-400 text-slate-800'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity and Add to Cart Section */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            
            <div className="flex items-center justify-between border border-slate-200 rounded-lg p-1.5 bg-slate-50 sm:w-28">
              <button
                id="pdp-qty-minus"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1.5 text-slate-550 hover:text-[#C9956A] transition"
              >
                <Minus size={13} />
              </button>
              <span className="font-mono text-sm font-bold text-slate-800 w-10 text-center">{quantity}</span>
              <button
                id="pdp-qty-plus"
                onClick={() => setQuantity(quantity + 1)}
                className="p-1.5 text-slate-550 hover:text-[#C9956A] transition"
              >
                <Plus size={13} />
              </button>
            </div>

            <button
              id="pdp-add-to-cart-btn"
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-[#C9956A] hover:bg-blue-600 active:scale-99 transition py-3 px-5 text-center font-sans text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-500/10 cursor-pointer"
            >
              <ShoppingBag size={15} />
              Add to Secure Cart
            </button>

          </div>

          {/* Secure seals */}
          <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
            <Truck size={14} className="text-[#C9956A]" />
            <span>Eligible for Free Secure Express Delivery. Inspected inside wood cases.</span>
          </div>

          {/* Specs Sliding Tabs */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex border-b border-slate-200 gap-6">
              <button
                id="pdp-tab-features"
                onClick={() => setActiveTab('features')}
                className={`pb-2 font-sans text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === 'features' ? 'border-b-2 border-[#C9956A] text-[#1A1A18]' : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                Features
              </button>
              <button
                id="pdp-tab-specs"
                onClick={() => setActiveTab('specs')}
                className={`pb-2 font-sans text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === 'specs' ? 'border-b-2 border-[#C9956A] text-[#1A1A18]' : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                Specifications
              </button>
              <button
                id="pdp-tab-shipping"
                onClick={() => setActiveTab('shipping')}
                className={`pb-2 font-sans text-xs font-bold uppercase tracking-wider transition ${
                  activeTab === 'shipping' ? 'border-b-2 border-[#C9956A] text-[#1A1A18]' : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                Shipping & Returns
              </button>
            </div>

            {/* Dynamic Tab Body content */}
            <div className="font-sans text-xs text-slate-600 leading-relaxed min-h-[100px]">
              
              {activeTab === 'features' && (
                <ul className="list-disc pl-4 space-y-1.5 text-slate-650">
                  {product.features?.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  )) || <li>High-grade raw engineering and custom fabrication.</li>}
                </ul>
              )}

              {activeTab === 'specs' && (
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-[11px]">
                  {product.specs ? (
                    Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="border-b border-slate-50 pb-1.5">
                        <span className="text-slate-400 uppercase font-bold">{key}:</span>
                        <p className="text-slate-800 mt-0.5">{val}</p>
                      </div>
                    ))
                  ) : (
                    <div>Minimal specifications list. Contact care for certified blueprints.</div>
                  )}
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-2">
                  <p><strong>Deliveries:</strong> All shipments dispatch from sabae, dispatching securely within 24 hours. Transit averages 2-3 standard weekdays.</p>
                  <p><strong>Returns:</strong> Complimentary collection boxes and custom postage labels included in packaging. Simple return registration via online dashboard.</p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* Customer Product Feedback Reviews Section Grid layout */}
      <section className="space-y-6 pt-10 border-t border-slate-100">
        <h2 className="font-sans text-xl font-bold tracking-tight text-[#1A1A18]">Client Feedback Reviews</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Write new feedback module */}
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 h-fit space-y-4">
            <h3 className="font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">Publish Feedback</h3>
            
            {reviewSubmitted ? (
              <div className="text-center py-6 space-y-2 text-emerald-800">
                <Check size={28} className="mx-auto text-emerald-500 animate-bounce" />
                <p className="font-sans text-xs font-bold">Review published for vetting.</p>
                <p className="font-sans text-[11px] text-slate-400">Thank you for rating your real Kova experience.</p>
                <button
                  id="pdp-reset-review-form"
                  onClick={() => setReviewSubmitted(false)}
                  className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] hover:underline"
                >
                  Write Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handlePublishReview} className="space-y-3.5">
                
                {/* Rating Select button group */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] font-bold text-slate-450 uppercase">Stars Rating</label>
                  <div className="flex gap-1.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        id={`review-rating-star-${star}`}
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-1 hover:scale-110 active:scale-95 transition cursor-pointer"
                      >
                        <Star size={18} className={star <= newRating ? 'fill-amber-500 text-amber-500' : 'text-slate-305'} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nickname */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] font-bold text-slate-450 uppercase">Your Name</label>
                  <input
                    id="review-input-username"
                    type="text"
                    required
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    placeholder="M. Schmidt"
                    className="w-full rounded-md border border-slate-205 bg-white px-3 py-1.5 font-sans text-xs focus:border-[#C9956A] focus:outline-none"
                  />
                </div>

                {/* Title */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] font-bold text-slate-450 uppercase">Review Header Title</label>
                  <input
                    id="review-input-title"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Incredible thread density"
                    className="w-full rounded-md border border-slate-205 bg-white px-3 py-1.5 font-sans text-xs focus:border-[#C9956A] focus:outline-none"
                  />
                </div>

                {/* Body Textarea */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] font-bold text-slate-450 uppercase">Feedback details</label>
                  <textarea
                    id="review-input-body"
                    required
                    rows={3}
                    value={newBody}
                    onChange={(e) => setNewBody(e.target.value)}
                    placeholder="Share actual details about tactile wear, ventilation, sizing or aesthetics..."
                    className="w-full rounded-md border border-slate-205 bg-white px-3 py-1.5 font-sans text-xs focus:border-[#C9956A] focus:outline-none"
                  ></textarea>
                </div>

                <button
                  id="review-publish-submit"
                  type="submit"
                  className="w-full rounded-lg bg-[#1A1A18] hover:bg-[#C9956A] py-2 font-sans text-xs font-semibold text-white tracking-wider uppercase transition cursor-pointer"
                >
                  Publish Verified Feedback
                </button>

              </form>
            )}

          </div>

          {/* Feed list of past comments */}
          <div className="lg:col-span-2 space-y-4">
            {reviewsList.length === 0 ? (
              <p className="font-sans text-xs text-slate-400 py-10 text-center">Be the first to leave user reviews about this Drop.</p>
            ) : (
              reviewsList.map((rev) => (
                <div
                  id={`review-item-${rev.id}`}
                  key={rev.id}
                  className="p-4 border border-slate-100 rounded-xl space-y-2 bg-white drop-shadow-xs"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-sans text-xs font-semibold text-slate-900">{rev.title}</p>
                      <div className="flex text-amber-500 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            className={i < rev.rating ? 'fill-amber-500 text-amber-500' : 'text-slate-200'}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="font-mono text-[9px] text-slate-400">{rev.date}</span>
                  </div>
                  
                  <p className="font-sans text-xs text-slate-650 leading-relaxed">{rev.body}</p>
                  
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="font-mono text-[9px] font-bold bg-slate-50 text-slate-500 px-2 py-0.5 rounded border border-slate-100">
                      Author: {rev.userName}
                    </span>
                    {rev.verified && (
                      <span className="font-mono text-[8.5px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100">
                        ✓ Verified Experience
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

      </section>

      {/* Suggested related carousel showcase */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-10 border-t border-slate-100">
          <div>
            <h2 className="font-sans text-lg font-bold tracking-tight text-[#1A1A18]">Aesthetic Pairings</h2>
            <p className="font-sans text-xs text-slate-400 mt-0.5">Other items in the {product.category} collection that complete the silhouette.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedProducts.map((rel) => (
              <div
                id={`related-prod-${rel.id}`}
                key={rel.id}
                onClick={() => {
                  setPage('shop');
                  // Trigger state updating lazily to prevent render loop
                  setTimeout(() => {
                    useStore.getState().setActiveProductId(rel.id);
                  }, 50);
                }}
                className="group relative cursor-pointer flex gap-3 p-3 border border-slate-110 rounded-xl bg-white hover:shadow transition"
              >
                <div className="aspect-[4/3] h-12 w-16 overflow-hidden rounded bg-slate-50 flex-shrink-0">
                  <Image
                    src={rel.images[0]?.url}
                    alt={rel.name}
                    productName={rel.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div>
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#C9956A] font-bold">{rel.brand}</span>
                  <h4 className="font-sans text-xs font-semibold text-slate-900 group-hover:text-[#C9956A] transition line-clamp-1 mt-0.5">
                    {rel.name}
                  </h4>
                  <p className="font-sans text-xs font-bold text-[#1A1A18] mt-1">${rel.basePrice}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
