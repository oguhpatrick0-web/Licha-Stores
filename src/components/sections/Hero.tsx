/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useStore } from '../../store';
import { CATEGORIES } from '../../data';
import { ArrowRight, Sparkles, MoveRight, Compass } from 'lucide-react';
import HeroMotionBg from '../ui/HeroMotionBg';

export default function Hero() {
  const { setPage, setSelectedCategory } = useStore();

  const handleCategorySelection = (slug: string) => {
    setSelectedCategory(slug);
    setPage('shop');
  };

  return (
    <div className="space-y-16 pb-16">
      
            {/* Immersive Ambient Video Hero Stage */}
      <section className="relative w-full min-h-[85vh] flex items-center bg-[#F7F5F0] overflow-hidden px-[6%] py-16 border border-slate-200">
        {/* Dynamic Video Layer Container (Homepage Exclusive) */}
        <div className="absolute inset-0 w-full h-full z-1 pointer-events-none select-none">
          {/* Canvas-powered interactive high-fidelity motion generator */}
          <HeroMotionBg />

          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-multiply pointer-events-none"
          >
            <source src="/videos/hero-motion-bg.mp4" type="video/mp4" />
          </video>
          
          {/* Architectural Blueprint Grid Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-40" 
            style={{ backgroundImage: 'radial-gradient(rgba(136, 133, 128, 0.12) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          ></div>
        </div>

        {/* Content Layer (Must maintain high contrast and clarity over the video) */}
        <div className="relative z-10 max-w-[800px] pointer-events-auto text-left">
          <span className="text-xs uppercase tracking-[0.2em] text-[#888580] block mb-4">THE SYMMETRY PLATFORM · DEBUT 2026</span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#1A1A18] tracking-tight leading-[1.1] mb-6">
            ENGINEERED FOR MOTION.
          </h1>
          <p className="text-sm sm:text-base text-[#888580] leading-relaxed mb-8 max-w-[600px]">
            Experience the pinnacle of high-integrity outerwear, modular accessories, and ergonomic shoes. Hydrophobic weaves, pure Japanese titanium, and anatomical frames engineered for the contemporary wanderer.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => handleCategorySelection('all')}
              className="px-8 py-4 bg-[#1A1A18] text-white tracking-[0.15em] text-xs uppercase font-mono hover:bg-[#2A2A26] transition-colors duration-300 cursor-pointer"
            >
              EXPLORE COLLECTION &rarr;
            </button>
            <button 
              onClick={() => handleCategorySelection('apparel')}
              className="px-8 py-4 border border-[#E0DDD6] text-[#1A1A18] tracking-[0.15em] text-xs uppercase font-mono hover:bg-white/50 transition-colors duration-300 cursor-pointer"
            >
              BROWSE APPAREL SHELLS
            </button>
          </div>
        </div>
      </section>

      {/* Categories Visual Grid Navigation */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="font-sans text-xl font-extrabold uppercase tracking-tight text-[#1A1A18]">Shop by Category</h2>
            <p className="font-sans text-xs text-slate-400 mt-1">Select a conceptual architectural branch to filters the portfolio.</p>
          </div>
          <button
            id="browse-all-categories-btn"
            onClick={() => handleCategorySelection('all')}
            className="group flex items-center gap-1 font-sans text-xs font-bold uppercase tracking-wider text-[#C9956A] hover:text-blue-700 transition cursor-pointer"
          >
            Browse All Branches
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <div
              id={`hero-category-card-${cat.slug}`}
              key={cat.id}
              onClick={() => handleCategorySelection(cat.slug)}
              className="group relative cursor-pointer overflow-hidden rounded-none border border-slate-200 bg-white transition hover:shadow-lg hover:-translate-y-0.5 aspect-[16/10]"
            >
              {/* Category Image */}
              <img
                src={cat.imageUrl}
                alt={cat.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-750 group-hover:scale-103"
              />
              
              {/* Category Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10"></div>
              
              {/* Texts */}
              <div className="absolute bottom-5 left-5 text-white">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">BRANCH DIVISION</span>
                <h3 className="font-sans text-lg font-extrabold uppercase tracking-tight mt-0.5">{cat.name}</h3>
                <p className="font-sans text-[10px] text-slate-300 mt-1">{cat.itemCount || 4} Curated Pieces</p>
              </div>
              
              {/* Go Button */}
              <div className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-none bg-white/10 backdrop-blur-sm text-white group-hover:bg-[#C9956A] group-hover:text-white transition-colors duration-300 border border-white/20">
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Values Promo Feature Grid - Re-engineered as Geometric blocks */}
      <section className="border border-slate-200 grid grid-cols-1 md:grid-cols-4 bg-white">
        
        {/* Card 1: Water Repellent */}
        <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50/50 transition-colors group">
          <p className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">01 / BARRIER</p>
          <h4 className="font-sans font-extrabold text-[#1A1A18] uppercase text-xs tracking-wide">Hydrolock Fabrications</h4>
          <p className="font-sans text-xs text-slate-500 leading-relaxed mt-2.5">
            Every outerwear thread receives precise nanotech coating processing, causing high storm droplets to bead and flow away seamlessly.
          </p>
        </div>

        {/* Card 2: Titanium */}
        <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 bg-[#F7F5F0]/55 hover:bg-slate-50/50 transition-colors group">
          <p className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">02 / STRUCTURE</p>
          <h4 className="font-sans font-extrabold text-[#1A1A18] uppercase text-xs tracking-wide">Fukui Pure Titanium</h4>
          <p className="font-sans text-xs text-slate-500 leading-relaxed mt-2.5">
            Our eyewear frames are handmade in Japanese Fukui mills, using raw medical-grade solid titanium blocks weighing a mere 14 grams.
          </p>
        </div>

        {/* Card 3: Merinos Wool */}
        <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50/50 transition-colors group">
          <p className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">03 / TOUCH</p>
          <h4 className="font-sans font-extrabold text-[#1A1A18] uppercase text-xs tracking-wide">Responsible Merinos</h4>
          <p className="font-sans text-xs text-slate-500 leading-relaxed mt-2.5">
            Sheared only during natural seasonal sheds, our sustainable Biella mills spin buttery-soft knitwares without chemical blends.
          </p>
        </div>

        {/* Card 4: Utility Member Box - Solid High Contrast Theme Accent */}
        <div className="bg-[#1A1A18] text-white p-8 flex flex-col justify-between group">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-widest font-bold text-slate-400 mb-2">04 / MEMBERS CLUB</p>
            <h4 className="font-sans text-sm font-extrabold uppercase leading-snug tracking-tight text-white">Join the Licha Stores collective for early blueprints.</h4>
          </div>
          <div 
            onClick={() => handleCategorySelection('all')}
            className="flex items-center gap-2 text-xs font-bold uppercase text-[#C9956A] hover:text-white transition-colors cursor-pointer mt-6"
          >
            Access Portal
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </div>
        </div>

      </section>

    </div>
  );
}
