/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LayoutDashboard, ShoppingCart, Users, Package, Settings, AlertTriangle, LogOut, ExternalLink } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Pseudocode / Middleware simulation representing requireAdmin in kova-db-auth-prompt (5).md
  // const user = await getCurrentUser();
  // if (!user || user.role !== 'admin') {
  //   return <AccessDenied />
  // }

  return (
    <div id="next-admin-layout" className="min-h-screen bg-[#1A1A18] text-slate-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-[#071324] border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-sans text-xl font-black tracking-tight text-white">KOVA</span>
            <span className="font-mono text-[9px] bg-[#C9956A]/25 text-[#C9956A] px-2 py-0.5 font-bold uppercase tracking-wider rounded">LABS ADMIN</span>
          </div>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="flex-1 p-4 space-y-1.5">
          <a
            href="/admin"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-[#C9956A] bg-[#C9956A]/10 transition"
          >
            <LayoutDashboard size={16} />
            Dashboard Overview
          </a>
          <a
            href="/admin/products"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:bg-slate-850 transition"
          >
            <Package size={16} />
            Products Database
          </a>
          <a
            href="/admin/orders"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:bg-slate-850 transition"
          >
            <ShoppingCart size={16} />
            Order Logs
          </a>
          <a
            href="/admin/customers"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:bg-slate-850 transition"
          >
            <Users size={16} />
            Customers Registry
          </a>
          <a
            href="/admin/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:bg-slate-850 transition"
          >
            <Settings size={16} />
            Studio Settings
          </a>
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <a
            href="/"
            className="flex items-center justify-between px-3 py-2 rounded text-[10px] font-mono uppercase tracking-wider text-slate-400 hover:text-white transition"
          >
            <span>Exit to Storefront</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </aside>

      <main className="flex-1 bg-[#1A1A18] p-8 md:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
