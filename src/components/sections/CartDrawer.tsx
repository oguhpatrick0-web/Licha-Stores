/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Percent, Sparkles, AlertCircle } from 'lucide-react';

export default function CartDrawer() {
  const {
    isCartDrawerOpen,
    setCartDrawerOpen,
    cart,
    updateCartQty,
    removeFromCart,
    promoApplied,
    promoError,
    applyPromo,
    removePromo,
    setPage
  } = useStore();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartDrawerOpen) return null;

  const subtotal = cart.reduce((acc, item) => {
    const itemPrice = item.variant.priceOverride || item.product.basePrice;
    return acc + itemPrice * item.quantity;
  }, 0);

  // Discount calculations
  let discountAmount = 0;
  if (promoApplied) {
    if (promoApplied.type === 'percentage') {
      discountAmount = (subtotal * promoApplied.value) / 100;
    } else {
      discountAmount = promoApplied.value;
    }
  }

  const shippingCost = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 15;
  const deliveryTax = subtotal === 0 ? 0 : (subtotal - discountAmount) * 0.08; // 8% tax rate
  const finalTotal = subtotal - discountAmount + shippingCost + deliveryTax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromo(promoInput);
    }
  };

  const handleCheckoutClick = () => {
    setCartDrawerOpen(false);
    setPage('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden" aria-modal="true" role="dialog">
      {/* Background Dimmer Backdrop */}
      <div
        id="cart-overlay-backdrop"
        onClick={() => setCartDrawerOpen(false)}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
      ></div>

      {/* Cart Slider Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 animate-slide-in">
        
        {/* Cart Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-[#1A1A18]" size={20} />
            <h2 className="font-sans text-base font-bold text-[#1A1A18] uppercase tracking-wider">Shopping Cart</h2>
            <span className="font-mono text-xs font-bold text-white bg-[#C9956A] px-2 py-0.5 rounded-full">
              {cart.reduce((cnt, i) => cnt + i.quantity, 0)}
            </span>
          </div>
          <button
            id="close-cart-drawer-btn"
            onClick={() => setCartDrawerOpen(false)}
            className="rounded-full p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Dynamic Cart Items List Section */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex h-3/4 flex-col items-center justify-center text-center space-y-4">
              <div className="rounded-full bg-slate-50 p-6 text-slate-350">
                <ShoppingBag size={48} />
              </div>
              <div>
                <p className="font-sans text-sm font-semibold text-slate-800">Your cart is entirely empty</p>
                <p className="font-sans text-xs text-slate-400 mt-1 max-w-[220px]">
                  Take a look at our premium Technical Collections and add some items.
                </p>
              </div>
              <button
                id="cart-drawer-empty-shop"
                onClick={() => {
                  setCartDrawerOpen(false);
                  setPage('shop');
                }}
                className="rounded-lg bg-[#1A1A18] hover:bg-[#C9956A] px-5 py-2 font-sans text-xs font-semibold text-white transition cursor-pointer"
              >
                Shop Collections
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const activePrice = item.variant.priceOverride || item.product.basePrice;
              
              return (
                <div
                  id={`cart-item-${item.variant.sku}`}
                  key={item.variant.sku}
                  className="flex gap-4 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                >
                  {/* Item Image */}
                  <div className="h-20 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-slate-50 border border-slate-100">
                    <img
                      src={item.product.images[0]?.url}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Meta Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-sans text-xs font-bold text-slate-900 line-clamp-1">{item.product.name}</h4>
                        <span className="font-sans text-xs font-bold text-slate-900">${activePrice}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-3 text-[10px] font-mono text-slate-400">
                        <span className="uppercase">Brand: {item.product.brand}</span>
                        <span>Color: {item.variant.color}</span>
                        <span>Size: {item.variant.size}</span>
                      </div>
                    </div>

                    {/* Quantity counter + Trash delete */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-150 rounded-lg p-0.5 bg-slate-50">
                        <button
                          id={`cart-minus-qty-${item.variant.sku}`}
                          onClick={() => updateCartQty(item.variant.sku, item.quantity - 1)}
                          className="p-1 text-slate-500 hover:text-[#C9956A] hover:bg-white rounded transition"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-medium text-slate-800">{item.quantity}</span>
                        <button
                          id={`cart-plus-qty-${item.variant.sku}`}
                          onClick={() => updateCartQty(item.variant.sku, item.quantity + 1)}
                          className="p-1 text-slate-500 hover:text-[#C9956A] hover:bg-white rounded transition"
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      <button
                        id={`cart-remove-item-${item.variant.sku}`}
                        onClick={() => removeFromCart(item.variant.sku)}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition"
                        aria-label="Remove item"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Promo Code Entry & Subtotal Checkout Summary Box */}
        {cart.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 p-6 space-y-4">
            
            {/* Promo application input template */}
            {!promoApplied ? (
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <div className="flex gap-2">
                  <input
                    id="cart-promo-input"
                    type="text"
                    placeholder="Enter promocode (KOVAWELCOME)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs focus:border-[#C9956A] focus:outline-none"
                  />
                  <button
                    id="cart-promo-apply-btn"
                    type="submit"
                    className="rounded-lg bg-[#1A1A18] hover:bg-[#C9956A] px-4 py-1.5 font-sans text-xs font-semibold text-white transition cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <div className="flex items-center gap-1.5 text-[10px] text-rose-500 font-medium">
                    <AlertCircle size={11} />
                    <span>{promoError}</span>
                  </div>
                )}
              </form>
            ) : (
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2 text-emerald-800">
                <div className="flex items-center gap-1.5 text-xs">
                  <Percent size={14} className="text-emerald-500" />
                  <span className="font-mono font-bold">{promoApplied.code}</span>
                  <span>Applied (-{promoApplied.type === 'percentage' ? `${promoApplied.value}%` : `$${promoApplied.value}`})</span>
                </div>
                <button
                  id="cart-promo-remove-btn"
                  onClick={removePromo}
                  className="font-mono text-[10px] text-rose-500 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Sum Calculations list */}
            <div className="space-y-2 text-xs border-b border-slate-150 pb-3">
              <div className="flex justify-between text-slate-550">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              {promoApplied && (
                <div className="flex justify-between text-emerald-600">
                  <span>Promo Code Discount ({promoApplied.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="flex justify-between text-slate-550">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
              </div>

              <div className="flex justify-between text-slate-550">
                <span>Sales Tax (8%)</span>
                <span>${deliveryTax.toFixed(2)}</span>
              </div>
            </div>

            {/* Sum Grand Total */}
            <div className="flex justify-between items-baseline">
              <span className="font-sans text-sm font-bold text-slate-900">Total</span>
              <span className="font-sans text-lg font-extrabold text-[#1A1A18]">${finalTotal.toFixed(2)}</span>
            </div>

            {/* Action Checkout button */}
            <button
              id="cart-checkout-proceed-btn"
              onClick={handleCheckoutClick}
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#C9956A] hover:bg-blue-600 py-3 text-center font-sans text-xs font-bold tracking-wider text-white shadow-lg shadow-blue-500/10 cursor-pointer"
            >
              Proceed to Secure Checkout
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>

            <p className="text-center font-mono text-[9px] text-slate-400">
              ⚡ Encrypted direct settlement and tracking powered by KOVA.
            </p>

          </div>
        )}

      </div>
    </div>
  );
}
