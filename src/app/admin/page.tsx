/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DollarSign, Clock, Users, ArrowUpRight, TrendingUp, Sparkles } from 'lucide-react';

export default function AdminDashboardPage() {
  // Mock Data representing state values from store / backend
  const stats = {
    totalRevenue: 2110,
    pendingOrdersCount: 1,
    recentUserSignups: 42,
  };

  const salesData = [
    { label: 'Mon', value: 420 },
    { label: 'Tue', value: 210 },
    { label: 'Wed', value: 580 },
    { label: 'Thu', value: 910 },
    { label: 'Fri', value: 340 },
    { label: 'Sat', value: 1240 },
    { label: 'Sun', value: 520 },
  ];

  return (
    <div id="next-admin-dashboard" className="space-y-8 text-white">
      <div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">KOVA e-commerce engine</span>
        <h1 className="text-3xl font-extrabold uppercase tracking-tight text-white mt-1">
          Dashboard Overview
        </h1>
        <p className="font-sans text-xs text-slate-400 mt-1">
          Continuous telemetry, system acquisitions, and checkout logs.
        </p>
      </div>

      {/* Grid counters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total revenue */}
        <div className="bg-[#071324] border border-slate-800 p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">01 / TOTAL REVENUE STRATUM</span>
            <p className="text-3xl font-mono font-black text-white">${stats.totalRevenue.toLocaleString()}</p>
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
              <TrendingUp size={11} /> +14.8% vs last week
            </span>
          </div>
          <div className="h-12 w-12 bg-[#C9956A]/10 rounded border border-[#C9956A]/25 flex items-center justify-center text-[#C9956A]">
            <DollarSign size={20} />
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-[#071324] border border-slate-800 p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">02 / PENDING ACQUISITIONS</span>
            <p className="text-3xl font-mono font-black text-[#C9956A]">{stats.pendingOrdersCount}</p>
            <span className="text-[10px] text-slate-400 font-mono">Requires urgent processing state</span>
          </div>
          <div className="h-12 w-12 bg-blue-500/10 rounded border border-blue-500/25 flex items-center justify-center text-blue-400">
            <Clock size={20} />
          </div>
        </div>

        {/* User Signups */}
        <div className="bg-[#071324] border border-slate-800 p-6 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">03 / ACTIVE ACCOUNTS CREATED</span>
            <p className="text-3xl font-mono font-black text-white">{stats.recentUserSignups}</p>
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
              +12 new registrations today
            </span>
          </div>
          <div className="h-12 w-12 bg-[#C9956A]/10 rounded border border-[#C9956A]/25 flex items-center justify-center text-white">
            <Users size={20} />
          </div>
        </div>

      </div>

      {/* Sales performance chart layout */}
      <div className="bg-[#071324] border border-slate-800 p-6">
        <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#C9956A] font-bold">SYSTEM CHART ENGINE</span>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Sales Distribution Telemetry</h3>
          </div>
          <span className="text-[10px] font-mono text-[#C9956A] bg-[#C9956A]/10 px-2.5 py-1 uppercase rounded tracking-widest font-bold">
            Live Stream
          </span>
        </div>

        {/* Custom Visual SVG/Tailwind Responsive Area & Bar Chart */}
        <div className="h-64 flex items-end gap-3.5 pt-4">
          {salesData.map((data, idx) => {
            const pct = Math.max(10, (data.value / 1240) * 100);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity mb-2">
                  ${data.value}
                </div>
                <div
                  style={{ height: `${pct}%` }}
                  className="w-full bg-[#C9956A] group-hover:bg-[#3B82F6] transition-all relative border border-[#C9956A]/50"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-white/20"></div>
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase mt-3 tracking-wider">
                  {data.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
