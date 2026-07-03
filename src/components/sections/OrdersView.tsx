/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useStore } from '../../store';
import { Package2, ArrowLeft, Clock, ShoppingBag, ShieldCheck } from 'lucide-react';

export default function OrdersView() {
  const { orders, setPage } = useStore();

  return (
    <div className="space-y-8 pb-16">
      
      {/* Return anchor */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <button
          id="orders-back-shop"
          onClick={() => setPage('shop')}
          className="flex items-center gap-1.5 font-sans text-xs font-semibold text-slate-500 hover:text-[#1A1A18] transition cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Catalog
        </button>
        <span className="font-sans text-xs text-slate-400">Licha Stores Verified History Desk</span>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-[#1A1A18] flex items-center gap-2">
            <Package2 size={24} className="text-[#C9956A]" />
            Your Purchases Log
          </h2>
          <p className="font-sans text-xs text-slate-400 mt-1">Review live transit tracking, materials invoices, and warranties.</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 border border-slate-120 p-8 rounded-xl space-y-4">
            <div className="rounded-full bg-slate-100 h-16 w-16 flex items-center justify-center mx-auto text-slate-400">
              <ShoppingBag size={28} />
            </div>
            <div>
              <p className="font-sans text-sm font-semibold text-slate-800">No transactions recorded yet</p>
              <p className="font-sans text-xs text-slate-405 mt-1 max-w-sm mx-auto">
                Once you complete your checkout forms and authorize your card details, invoices occur natively here.
              </p>
            </div>
            <button
              id="orders-empty-browse"
              onClick={() => setPage('shop')}
              className="rounded-lg bg-[#1A1A18] hover:bg-[#C9956A] px-5 py-2 font-sans text-xs font-semibold text-white transition cursor-pointer"
            >
              Shop Collections
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((ord) => (
              <div
                id={`user-order-${ord.orderNumber}`}
                key={ord.orderNumber}
                className="bg-white border border-slate-150 rounded-xl overflow-hidden shadow-sm"
              >
                
                {/* Header info */}
                <div className="bg-slate-50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-150">
                  <div className="space-y-1">
                    <p className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">ORDER REFERENCE</p>
                    <p className="font-mono text-sm font-bold text-[#1A1A18]">{ord.orderNumber}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">TRANSACTION DATE</p>
                    <p className="font-sans text-xs font-semibold text-slate-700">{ord.date}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">TOTAL AMOUNT Paid</p>
                    <p className="font-sans text-sm font-extrabold text-[#C9956A]">${ord.total.toFixed(2)}</p>
                  </div>
                  {/* Real-time simulated status */}
                  <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded px-2.5 py-1 text-xs font-mono font-bold">
                    <Clock size={13} className="animate-spin text-emerald-600" />
                    DISPATCHING
                  </div>
                </div>

                {/* Main purchase details contents */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Items list snapshots */}
                  <div className="space-y-4">
                    <p className="font-sans text-xs font-bold text-[#1A1A18] uppercase tracking-wider">Purchased Items</p>
                    
                    <div className="space-y-3">
                      {ord.items.map((item) => (
                        <div key={item.variant.sku} className="flex gap-3 text-xs align-middle">
                          <img
                            src={item.product.images[0]?.url}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="h-12 w-9 rounded object-cover border border-slate-100"
                          />
                          <div className="flex-1">
                            <p className="font-sans font-bold text-slate-900">{item.product.name}</p>
                            <p className="font-mono text-[10px] text-slate-400 mt-0.5">
                              Size: {item.variant.size} · Color: {item.variant.color} · Qty: {item.quantity}
                            </p>
                          </div>
                          <span className="font-sans text-xs font-bold text-slate-700">
                            ${(item.variant.priceOverride || item.product.basePrice) * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping address & Invoice Summary */}
                  <div className="space-y-4 md:border-l md:border-slate-100 md:pl-8 space-y-4">
                    <div>
                      <p className="font-sans text-xs font-bold text-[#1A1A18] uppercase tracking-wider mb-2">Delivery Address</p>
                      <div className="rounded-lg bg-slate-50 border border-slate-100 p-3 font-sans text-xs text-slate-600 space-y-1">
                        <p className="font-bold text-slate-900">{ord.shippingAddress.firstName} {ord.shippingAddress.lastName}</p>
                        <p>{ord.shippingAddress.address}</p>
                        <p>{ord.shippingAddress.city}, {ord.shippingAddress.zip}</p>
                      </div>
                    </div>

                    <div>
                      <p className="font-sans text-xs font-bold text-[#1A1A18] uppercase tracking-wider mb-2">Invoice Settlement</p>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between text-slate-500">
                          <span>Subtotal:</span>
                          <span>${ord.subtotal.toFixed(2)}</span>
                        </div>
                        {ord.discount > 0 && (
                          <div className="flex justify-between text-emerald-600">
                            <span>Promotional Discount:</span>
                            <span>-${ord.discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-slate-500">
                          <span>Shipping:</span>
                          <span>{ord.subtotal >= 150 ? 'FREE' : '$15.00'}</span>
                        </div>
                        <div className="flex justify-between font-bold text-slate-900 border-t border-slate-100 pt-1.5 mt-1.5">
                          <span>Amount Settled:</span>
                          <span>${ord.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Footer seal */}
                <div className="border-t border-slate-110 px-6 py-2.5 bg-slate-50/50 flex items-center gap-1.5 font-mono text-[9px] text-slate-400">
                  <ShieldCheck size={12} className="text-[#C9956A]" />
                  <span>Stripe Authorized Token family processed successfully. Double-vetted container code.</span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
