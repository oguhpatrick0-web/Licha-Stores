/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { Mail, ArrowRight, ShieldCheck, Truck, RefreshCw, Sparkles, Check, ShoppingCart } from 'lucide-react';

export default function Footer() {
  const { setPage, setSelectedCategory } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 2000);
    }
  };

  return (
    <footer className="bg-[#1A1A18] text-slate-300">
      
      {/* Upper Features Bar */}
      <div className="border-b border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-slate-800/80 p-2 text-[#C9956A]">
                <Truck size={20} />
              </div>
              <div>
                <p className="font-sans text-xs font-bold text-white uppercase tracking-wider">Express Dispatch</p>
                <p className="font-sans text-xs text-slate-400 mt-1">Complimentary premium shipping on all orders over $150.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-full bg-slate-800/80 p-2 text-[#C9956A]">
                <RefreshCw size={20} />
              </div>
              <div>
                <p className="font-sans text-xs font-bold text-white uppercase tracking-wider">Adaptive Returns</p>
                <p className="font-sans text-xs text-slate-400 mt-1">Simple 30-day effortless return portal with pre-paid labels.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-full bg-slate-800/80 p-2 text-[#C9956A]">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="font-sans text-xs font-bold text-white uppercase tracking-wider">Unmatched Integrity</p>
                <p className="font-sans text-xs text-slate-400 mt-1">Secure payment gateway layers authenticated with Stripe encryption.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-full bg-slate-800/80 p-2 text-[#C9956A]">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="font-sans text-xs font-bold text-white uppercase tracking-wider">Licha Certified</p>
                <p className="font-sans text-xs text-slate-400 mt-1">100% genuine custom-fabricated luxury materials and warranties.</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Sitemap */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand Intro */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <ShoppingCart className="text-[#C9956A]" size={24} />
              <span className="font-sans text-2xl font-black tracking-tighter text-white select-none">
                Licha Stores
              </span>
            </div>
            <p className="mt-4 font-sans text-sm text-slate-400 max-w-sm leading-relaxed">
              Licha Stores sits at the convergence of pure minimalist aesthetics and ultra-functional engineering. We model garments and gear that honor clean geometry and high durability.
            </p>
            <div className="mt-6 flex space-x-3">
              <span className="inline-block h-2 w-2 rounded-full bg-[#C9956A]"></span>
              <span className="font-sans text-xs text-slate-500 font-mono">Curated in Sabae & Biella</span>
            </div>
          </div>

          {/* Directory Links */}
          <div>
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-widest">Shop</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <button
                  onClick={() => { setSelectedCategory('all'); setPage('shop'); }}
                  className="font-sans text-xs text-slate-400 hover:text-white transition"
                >
                  All Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setSelectedCategory('apparel'); setPage('shop'); }}
                  className="font-sans text-xs text-slate-400 hover:text-white transition"
                >
                  Tech Apparel
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setSelectedCategory('footwear'); setPage('shop'); }}
                  className="font-sans text-xs text-slate-400 hover:text-white transition"
                >
                  Ergonomic Footwear
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setSelectedCategory('accessories'); setPage('shop'); }}
                  className="font-sans text-xs text-slate-400 hover:text-white transition"
                >
                  Modular Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-widest">Client Care</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="font-sans text-xs text-slate-400 hover:text-white transition">Order Tracking</a></li>
              <li><a href="#" className="font-sans text-xs text-slate-400 hover:text-white transition">Sizing Blueprints</a></li>
              <li><a href="#" className="font-sans text-xs text-slate-400 hover:text-white transition">Sustainability Charter</a></li>
              <li><a href="#" className="font-sans text-xs text-slate-400 hover:text-white transition">Contact Specialist</a></li>
            </ul>
          </div>

          {/* Newsletter Input Box */}
          <div>
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-widest">Newsletter</h4>
            <p className="mt-4 font-sans text-xs text-slate-400 leading-relaxed">
              Subscribe to unlock priority drops, private pre-sales, and technical insights.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="relative flex items-center border border-slate-700 bg-slate-900/60 rounded-lg p-1.5 focus-within:border-[#C9956A] transition">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent p-1 font-sans text-xs focus:outline-none placeholder-slate-500 text-white"
                  required
                />
                <button
                  type="submit"
                  className="flex h-8 w-8 items-center justify-center rounded bg-[#C9956A] text-white hover:bg-blue-700 transition"
                >
                  {subscribed ? <Check size={14} /> : <ArrowRight size={14} />}
                </button>
              </div>
            </form>
            {subscribed && (
              <p className="mt-2 font-mono text-[10px] text-emerald-400 animate-pulse">
                ✓ Access credentials registered successfully.
              </p>
            )}
          </div>

        </div>

        {/* Footer Base copyright info */}
        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="font-mono text-[10px] text-slate-500">
              &copy; {new Date().getFullYear()} Licha Stores. All project structures aligned. Designed for extreme fluid posture.
            </p>
            <div className="flex items-center gap-2.5 text-[9px] font-mono tracking-wider text-slate-500 uppercase">
              <span>Free Shipping Over $150</span>
              <span className="text-slate-700">·</span>
              <span>Sustainable Sourcing</span>
              <span className="text-slate-700">·</span>
              <span>Global Logistics</span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex space-x-6">
              <span className="font-sans text-[10px] text-slate-500 uppercase tracking-widest hover:text-white cursor-pointer select-none">PRIVACY</span>
              <span className="font-sans text-[10px] text-slate-500 uppercase tracking-widest hover:text-white cursor-pointer select-none">TERMS OF UTILITY</span>
              <span className="font-sans text-[10px] text-slate-505 uppercase tracking-widest hover:text-white cursor-pointer select-none">SITEMAP</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-slate-550 border border-slate-800/80 px-2 py-0.5 bg-slate-900/60 select-none">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              <span>System Status: Optimized</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
