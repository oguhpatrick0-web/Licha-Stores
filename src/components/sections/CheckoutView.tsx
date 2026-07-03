/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { ShieldCheck, ArrowLeft, CreditCard, Lock, CheckCircle, Clock } from 'lucide-react';

export default function CheckoutView() {
  const {
    cart,
    promoApplied,
    clearCart,
    setPage,
    user,
    addOrder
  } = useStore();

  // Redirect to shop if cart is empty and page is active
  if (cart.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <CheckCircle size={48} className="mx-auto text-emerald-500 animate-bounce" />
        <h2 className="font-sans text-lg font-bold text-slate-800">Your order has been authorized!</h2>
        <p className="font-sans text-xs text-slate-450 max-w-sm mx-auto">
          We received your premium settlement. You can follow the status logs in your dashboard profile.
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setPage('orders')}
            className="rounded-lg bg-[#1A1A18] px-4 py-2 font-mono text-xs font-bold text-white uppercase tracking-wider"
          >
            My Orders Log
          </button>
          <button
            onClick={() => setPage('home')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Home
          </button>
        </div>
      </div>
    );
  }

  // Delivery state inputs
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  
  // Card elements state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  
  // Loading Simulation
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sum Math
  const subtotal = cart.reduce((acc, item) => {
    const p = item.variant.priceOverride || item.product.basePrice;
    return acc + p * item.quantity;
  }, 0);

  let discountAmount = 0;
  if (promoApplied) {
    if (promoApplied.type === 'percentage') {
      discountAmount = (subtotal * promoApplied.value) / 100;
    } else {
      discountAmount = promoApplied.value;
    }
  }

  const shippingCost = subtotal >= 150 ? 0 : 15;
  const taxCost = (subtotal - discountAmount) * 0.08;
  const finalTotal = subtotal - discountAmount + shippingCost + taxCost;

  // Format Card input
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = e.target.value
      .replace(/\D/g, '')
      .replace(/(.{4})/g, '$1 ')
      .trim()
      .slice(0, 19);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = e.target.value
      .replace(/\D/g, '')
      .replace(/(.{2})/, '$1/')
      .trim()
      .slice(0, 5);
    setCardExpiry(formatted);
  };

  const handleCVCChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCardCVC(v);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Simplistic visual check
    if (!address || !city || !zip) {
      setErrorMessage('Please specify your shipping delivery credentials.');
      return;
    }
    if (cardNumber.length < 19 || cardExpiry.length < 5 || cardCVC.length < 3) {
      setErrorMessage('Please inspect your Credit Card inputs (16 Digits, Expiry MM/YY, CVC).');
      return;
    }

    setIsProcessing(true);

    // Simulate 2s delay talking with Stripe gateways
    setTimeout(() => {
      setIsProcessing(false);
      
      const orderNumber = `LS-${new Date().getFullYear()}-${Math.floor(Math.random() * 89999) + 10000}`;
      
      // Save order structure inside Store history list
      addOrder({
        orderNumber,
        items: [...cart],
        subtotal,
        discount: discountAmount,
        total: finalTotal,
        date: new Date().toISOString().split('T')[0],
        shippingAddress: {
          firstName,
          lastName,
          address,
          city,
          zip
        }
      });

      // Clear the user's basket
      clearCart();
      setPage('orders');
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <button
          id="checkout-cancel-pdp"
          onClick={() => setPage('shop')}
          className="flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-500 hover:text-[#1A1A18] transition cursor-pointer"
        >
          <ArrowLeft size={14} /> Cancel / Continue Browsing
        </button>
        <span className="font-sans text-xs text-slate-400">Licha Stores Secure Single-Page Settlement Layer</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Form Inputs Left (7 cols) */}
        <form onSubmit={handlePaymentSubmit} className="lg:col-span-7 space-y-6">
          
          {/* Display warnings */}
          {errorMessage && (
            <div className="rounded-lg bg-rose-50 border border-rose-100 p-4 text-rose-800 text-xs font-medium">
              ⚠️ {errorMessage}
            </div>
          )}

          {/* Delivery section */}
          <div className="space-y-4">
            <h3 className="font-sans text-sm font-bold text-[#1A1A18] uppercase tracking-wider">1. Secure Shipping Delivery</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-mono text-[9px] font-bold text-slate-400 uppercase">First Name</label>
                <input
                  id="checkout-firstname"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full rounded-md border border-slate-205 bg-white px-3 py-2 font-sans text-xs focus:border-[#C9956A] focus:outline-none text-slate-800"
                  placeholder="Jane"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[9px] font-bold text-slate-400 uppercase">Last Name</label>
                <input
                  id="checkout-lastname"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full rounded-md border border-slate-205 bg-white px-3 py-2 font-sans text-xs focus:border-[#C9956A] focus:outline-none text-slate-800"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[9px] font-bold text-slate-400 uppercase">Street Address</label>
              <input
                id="checkout-address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-md border border-slate-205 bg-white px-3 py-2 font-sans text-xs focus:border-[#C9956A] focus:outline-none text-slate-800"
                placeholder="100 Pine Way, Suite B"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-mono text-[9px] font-bold text-slate-400 uppercase">City / Municipality</label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-md border border-slate-205 bg-white px-3 py-2 font-sans text-xs focus:border-[#C9956A] focus:outline-none text-slate-800"
                  placeholder="Portland"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[9px] font-bold text-slate-400 uppercase">Postcode / ZIP</label>
                <input
                  id="checkout-zip"
                  type="text"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full rounded-md border border-slate-205 bg-white px-3 py-2 font-sans text-xs focus:border-[#C9956A] focus:outline-none text-slate-800"
                  placeholder="97201"
                />
              </div>
            </div>
          </div>

          {/* Checkout Payment Card section */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex justify-between items-center">
              <h3 className="font-sans text-sm font-bold text-[#1A1A18] uppercase tracking-wider flex items-center gap-1">
                <CreditCard size={15} className="text-[#C9956A]" />
                2. Stripe Gateway Settlement Card
              </h3>
              <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100 font-bold">
                <Lock size={10} />
                SECURED SSL
              </div>
            </div>

            <div className="rounded-xl bg-slate-900 text-white p-5 space-y-4 shadow-md relative overflow-hidden">
              {/* Card visual elements decoration */}
              <div className="absolute right-0 top-0 h-40 w-40 bg-gradient-to-br from-blue-500 to-transparent opacity-10 rounded-full translate-x-12 -translate-y-12"></div>
              
              <div className="flex justify-between items-baseline">
                <span className="font-sans text-xs font-bold tracking-widest text-[#C9956A]">KOVA</span>
                <span className="font-mono text-[9px] text-slate-500">DIGITAL CARD SYSTEM</span>
              </div>

              {/* Card Number */}
              <div className="space-y-1">
                <label className="font-mono text-[8px] text-slate-400 uppercase tracking-widest">Credit Card Number</label>
                <input
                  id="checkout-card-number-input"
                  type="text"
                  required
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 font-mono text-xs focus:border-[#C9956A] focus:outline-none placeholder-slate-600 text-white tracking-widest"
                  placeholder="4111 2222 3333 4444"
                />
              </div>

              {/* Exp & CVC */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Expiry Date</label>
                  <input
                    id="checkout-card-expiry-input"
                    type="text"
                    required
                    value={cardExpiry}
                    onChange={handleExpiryChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 font-mono text-xs focus:border-[#C9956A] focus:outline-none placeholder-slate-600 text-white"
                    placeholder="MM/YY"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">CVC / Secure Code</label>
                  <input
                    id="checkout-card-cvc-input"
                    type="password"
                    required
                    value={cardCVC}
                    onChange={handleCVCChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 font-mono text-xs focus:border-[#C9956A] focus:outline-none placeholder-slate-600 text-white"
                    placeholder="•••"
                  />
                </div>
              </div>

            </div>

          </div>

          {/* Action Trigger Button */}
          <button
            id="checkout-pay-submit"
            type="submit"
            disabled={isProcessing}
            className={`w-full flex items-center justify-center gap-2 rounded-lg py-3 text-center font-sans text-xs font-bold uppercase tracking-wider text-white shadow-lg transition duration-200 cursor-pointer ${
              isProcessing
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-[#C9956A] hover:bg-blue-600 shadow-blue-500/10'
            }`}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2 font-mono text-[11px] font-bold">
                <Clock size={14} className="animate-spin text-white" />
                In Progress: SECURING STRIPE SETTLEMENT...
              </span>
            ) : (
                <>
                  <ShieldCheck size={14} />
                  Authorize and Pay ${finalTotal.toFixed(2)}
                </>
            )}
          </button>

          <p className="font-mono text-[9px] text-slate-400 text-center">
            🔒 Fully encrypted 256-bit bank security standard. Payments processed natively via Stripe.
          </p>

        </form>

        {/* Rigth Details Box summary (5 cols) */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-150 p-6 rounded-xl h-fit space-y-4">
          <h3 className="font-sans text-sm font-bold text-[#1A1A18] uppercase tracking-wider">Purchase Overview</h3>
          
          {/* Order listing items list */}
          <div className="max-h-[220px] overflow-y-auto space-y-3">
            {cart.map((item) => (
              <div key={item.variant.sku} className="flex gap-3 text-xs border-b border-white pb-3 last:border-none last:pb-0">
                <img
                  src={item.product.images[0]?.url}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-8 object-cover rounded bg-white"
                />
                <div className="flex-1">
                  <p className="font-sans font-bold text-slate-800 line-clamp-1">{item.product.name}</p>
                  <p className="font-mono text-[10px] text-slate-400">Qty: {item.quantity} · Size: {item.variant.size}</p>
                </div>
                <span className="font-sans font-bold text-slate-800">${(item.variant.priceOverride || item.product.basePrice) * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Sums Breakdown */}
          <div className="border-t border-slate-200 pt-3 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-550">
              <span>Items Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            {promoApplied && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Code Applied ({promoApplied.code})</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-550">
              <span>Shipping cost</span>
              <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
            </div>

            <div className="flex justify-between text-slate-550">
              <span>Estimated Sales Tax (8%)</span>
              <span>${taxCost.toFixed(2)}</span>
            </div>

            <div className="flex justify-between items-baseline pt-2 border-t border-slate-200">
              <span className="font-sans text-sm font-bold text-slate-900">Total Settlement</span>
              <span className="font-sans text-base font-extrabold text-[#1A1A18]">${finalTotal.toFixed(2)}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
