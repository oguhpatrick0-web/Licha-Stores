/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Package, Search, Plus, Filter, Edit, Trash, ExternalLink } from 'lucide-react';

export default function AdminProductsPage() {
  // Pure visual representation conforming to Next.js CRUD specifications
  const products = [
    { id: 'prod-01', name: 'Kova Tech Trench Coat', category: 'Apparel', basePrice: 520, stock: 65, brand: 'KOVA Lab' },
    { id: 'prod-02', name: 'Kova Aerovent Sneaker', category: 'Footwear', basePrice: 290, stock: 40, brand: 'KOVA Footwear' },
    { id: 'prod-03', name: 'Carbon Wallet 01', category: 'Accessories', basePrice: 120, stock: 110, brand: 'KOVA modular' },
  ];

  return (
    <div id="next-admin-products" className="space-y-8 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">KOVA DB REGISTRY</span>
          <h1 className="text-3xl font-extrabold uppercase tracking-tight text-white mt-1">
            Products Database
          </h1>
          <p className="font-sans text-xs text-slate-400 mt-1">
            Create, Read, Update, and Delete KOVA pieces inside catalog tables.
          </p>
        </div>

        <button className="self-start sm:self-auto px-5 py-3 bg-[#C9956A] hover:bg-blue-600 font-bold text-xs uppercase tracking-widest transition flex items-center gap-2 text-white">
          <Plus size={14} /> Inject New Product
        </button>
      </div>

      {/* Filter and Search actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-center bg-[#071324] border border-slate-800 p-4">
        <div className="relative flex-1 w-full">
          <span className="absolute left-3 top-2.5 text-slate-500">
            <Search size={14} />
          </span>
          <input
            type="text"
            className="w-full bg-[#1A1A18] border border-slate-800 py-2 pl-9 pr-4 text-xs font-sans focus:outline-none focus:border-[#C9956A] text-slate-100 placeholder-slate-500"
            placeholder="Search items by label, type, or serial ID..."
          />
        </div>

        <div className="flex gap-2.5 w-full sm:w-auto">
          <select className="flex-1 sm:flex-none bg-[#1A1A18] border border-slate-800 p-2 text-xs font-sans text-slate-400 focus:outline-[#C9956A]">
            <option>All Categories</option>
            <option>Apparel</option>
            <option>Footwear</option>
            <option>Accessories</option>
          </select>

          <button className="p-2 border border-slate-800 hover:bg-slate-850 text-slate-400 transition" title="Sort order">
            <Filter size={14} />
          </button>
        </div>
      </div>

      {/* Table listing */}
      <div className="bg-[#071324] border border-slate-800 overflow-x-auto">
        <table className="w-full text-left font-sans text-xs">
          <thead className="bg-[#1A1A18] border-b border-slate-800 font-mono text-[9px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="p-4">Specimen Details</th>
              <th className="p-4">Category</th>
              <th className="p-4">Acquisition price</th>
              <th className="p-4">Stock on-hand</th>
              <th className="p-4">Brand Origin</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850 font-sans text-slate-300">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-850/50">
                <td className="p-4">
                  <div>
                    <p className="font-bold text-white uppercase">{p.name}</p>
                    <p className="text-[10px] font-mono text-slate-550 lowercase tracking-tight mt-0.5">{p.id}</p>
                  </div>
                </td>
                <td className="p-4 text-slate-450 uppercase font-mono text-[10px]">{p.category}</td>
                <td className="p-4 font-mono font-bold text-white">${p.basePrice}</td>
                <td className="p-4 font-mono">{p.stock} units</td>
                <td className="p-4 text-slate-400">{p.brand}</td>
                <td className="p-4 text-right space-x-1">
                  <button className="p-2 border border-slate-800 text-slate-400 hover:text-white hover:bg-[#C9956A]/10 transition" title="Modify Specs">
                    <Edit size={12} />
                  </button>
                  <button className="p-2 border border-slate-800 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition" title="Delete Specimen">
                    <Trash size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
