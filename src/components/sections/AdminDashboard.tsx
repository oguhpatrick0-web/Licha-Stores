/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore, Order } from '../../store';
import { Product } from '../../types';
import ProductEditForm from '../../app/admin/components/ProductEditForm';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Plus,
  Search,
  Filter,
  Edit,
  Trash,
  Check,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  DollarSign,
  Clock,
  UserCheck,
  RotateCcw,
  Eye,
  Menu,
  X
} from 'lucide-react';

export default function AdminDashboard() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetCatalog,
    orders,
    updateOrderStatus,
    user,
    setPage
  } = useStore();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'customers' | 'settings'>('dashboard');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'all' | 'pending' | 'shipped' | 'cancelled'>('all');

  // Customer Management Mock Array
  const [customers, setCustomers] = useState([
    { email: 'oguhpatrick0@gmail.com', name: 'Patrick Oguh', joined: '2026-06-15', ordersCount: 3, role: 'admin' },
    { email: 'marcus.vance@example.com', name: 'Marcus Vance', joined: '2026-06-14', ordersCount: 1, role: 'customer' },
    { email: 'elena.ro@domain.com', name: 'Elena Rostova', joined: '2026-06-12', ordersCount: 1, role: 'customer' },
    { email: 'hiro.tan@tech.jp', name: 'Hiroshi Tanaka', joined: '2026-06-10', ordersCount: 1, role: 'customer' },
    { email: 'amara.oko@lagos.ng', name: 'Amara Okonkwo', joined: '2026-06-05', ordersCount: 1, role: 'customer' },
  ]);

  // Calculations for Dashboard Stats
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const shippedOrders = orders.filter((o) => o.status === 'shipped');
  const cancelledOrders = orders.filter((o) => o.status === 'cancelled');

  // SVG Chart representation
  // We'll map order amounts by date groups
  const chartDays = [
    { label: 'Mon', value: 240 },
    { label: 'Tue', value: 120 },
    { label: 'Wed', value: 450 },
    { label: 'Thu', value: 380 },
    { label: 'Fri', value: 520 },
    { label: 'Sat', value: 940 },
    { label: 'Sun', value: Math.max(150, totalRevenue % 1500) }, // link custom dynamically to store orders
  ];

  const handleEditProductClick = (prod: Product) => {
    setEditingProduct(prod);
    setIsFormOpen(true);
  };

  const handleAddNewProductClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleProductSave = (newOrUpdatedProd: Product) => {
    const isEditing = !!editingProduct;
    if (isEditing) {
      updateProduct(newOrUpdatedProd);
      alert(`Success: Specimen "${newOrUpdatedProd.name}" records updated in local store catalog.`);
    } else {
      addProduct(newOrUpdatedProd);
      alert(`Success: Specimen "${newOrUpdatedProd.name}" successfully injected into local store catalog.`);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProductClick = (id: string, name: string) => {
    if (confirm(`Action required: Confirm irreversible exclusion of specimen "${name}" from store database tables?`)) {
      deleteProduct(id);
    }
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                          p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
                          p.id.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCat = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    return matchesSearch && matchesCat;
  });

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter === 'all') return true;
    return o.status === orderStatusFilter;
  });

  return (
    <div id="admin-interactive-control-panel" className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row min-h-[680px]">
      
      {/* Sidebar Nav section */}
      <aside className="w-full md:w-64 bg-[#1A1A18] text-slate-300 md:shrink-0 flex flex-col border-r border-[#1e293b]">
        
        {/* Banner header of admin */}
        <div className="p-6 border-b border-[#0f172a] bg-[#071324] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-sans text-lg font-black tracking-tighter text-white">KOVA</span>
            <span className="font-mono text-[9px] bg-[#C9956A]/25 text-[#C9956A] px-2 py-0.5 rounded font-bold uppercase tracking-wider">PORTAL</span>
          </div>
          <button
            onClick={() => setPage('home')}
            className="text-slate-400 hover:text-white transition md:hidden"
            title="Close Dashboard"
          >
            <X size={16} />
          </button>
        </div>

        {/* Sidebar Items list */}
        <nav className="flex-1 p-4 space-y-1">
          <button
            id="tab-dashboard-overview"
            onClick={() => { setActiveTab('dashboard'); setIsFormOpen(false); }}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition rounded text-left ${
              activeTab === 'dashboard'
                ? 'bg-[#C9956A]/15 text-[#C9956A] border-l-2 border-l-[#C9956A]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard size={14} />
            Dashboard Overview
          </button>

          <button
            id="tab-products-database"
            onClick={() => { setActiveTab('products'); }}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition rounded text-left ${
              activeTab === 'products'
                ? 'bg-[#C9956A]/15 text-[#C9956A] border-l-2 border-l-[#C9956A]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Package size={14} />
            Products Database
          </button>

          <button
            id="tab-orders-logs"
            onClick={() => { setActiveTab('orders'); setIsFormOpen(false); }}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition rounded text-left ${
              activeTab === 'orders'
                ? 'bg-[#C9956A]/15 text-[#C9956A] border-l-2 border-l-[#C9956A]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ShoppingCart size={14} />
            Order Logs
          </button>

          <button
            id="tab-customers-registry"
            onClick={() => { setActiveTab('customers'); setIsFormOpen(false); }}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition rounded text-left ${
              activeTab === 'customers'
                ? 'bg-[#C9956A]/15 text-[#C9956A] border-l-2 border-l-[#C9956A]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Users size={14} />
            Customers Registry
          </button>

          <button
            id="tab-studio-settings"
            onClick={() => { setActiveTab('settings'); setIsFormOpen(false); }}
            className={`flex w-full items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition rounded text-left ${
              activeTab === 'settings'
                ? 'bg-[#C9956A]/15 text-[#C9956A] border-l-2 border-l-[#C9956A]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Settings size={14} />
            Studio Settings
          </button>
        </nav>

        {/* User context footer card */}
        <div className="p-4 border-t border-[#1e293b] bg-[#071324] space-y-2">
          <div className="p-2 border border-slate-800 rounded bg-[#1A1A18] flex flex-col gap-0.5">
            <span className="font-mono text-[8px] tracking-widest uppercase text-[#C9956A] font-black">AUTHORIZED ADMIN SESSION</span>
            <span className="text-[10px] font-bold text-white truncate">{user?.firstName} {user?.lastName}</span>
            <button
              onClick={() => {
                setPage('home');
              }}
              className="text-[9px] font-sans font-bold text-[#C9956A] hover:underline uppercase text-left mt-1"
            >
              ← Back to Web Store
            </button>
          </div>
        </div>
      </aside>

      {/* Main panel displays */}
      <main className="flex-1 bg-white p-6 sm:p-8 flex flex-col justify-between">
        <div className="space-y-6">
          
          {/* Dashboard overview */}
          {activeTab === 'dashboard' && !isFormOpen && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b border-slate-100 pb-3 gap-1">
                <div>
                  <h1 className="font-sans text-xl font-bold uppercase tracking-tight text-[#1A1A18]">Telemetry Command Deck</h1>
                  <p className="font-sans text-xs text-slate-400">Core financial metrics, pending checkouts, and customer signups.</p>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded font-black">
                  ONLINE LIVE DATABASE
                </span>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Total Revenue */}
                <div className="border border-slate-200 p-5 rounded-xl bg-white shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">Total Acquisitions Volume</span>
                    <p className="text-2xl font-mono font-black text-[#1A1A18]">${totalRevenue.toLocaleString()}</p>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[9px] text-emerald-600 font-bold">
                      <TrendingUp size={10} /> +18.2% vs last term
                    </span>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-[#C9956A]/10 flex items-center justify-center text-[#C9956A]">
                    <DollarSign size={16} />
                  </div>
                </div>

                {/* Pending Orders Count */}
                <div className="border border-slate-200 p-5 rounded-xl bg-white shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">Pending Deliveries</span>
                    <p className="text-2xl font-mono font-black text-[#C9956A]">{pendingOrders.length}</p>
                    <span className="text-[9px] font-mono text-slate-400">Awaiting status transitions</span>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-600">
                    <Clock size={16} />
                  </div>
                </div>

                {/* Customers Count */}
                <div className="border border-slate-200 p-5 rounded-xl bg-white shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">Registrations Count</span>
                    <p className="text-2xl font-mono font-black text-[#1A1A18]">{customers.length}</p>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[9px] text-emerald-600 font-bold">
                      <TrendingUp size={10} /> +2 New Accounts
                    </span>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                    <Users size={16} />
                  </div>
                </div>

              </div>

              {/* Graphic Area */}
              <div className="border border-slate-200 p-5 rounded-xl bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-6">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">Live Stream Statistics</span>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A18]">Weekly Sales Volume Scatter</h2>
                  </div>
                  <span className="text-[9px] font-mono text-[#C9956A] font-bold bg-[#C9956A]/15 px-2 py-0.5 uppercase tracking-widest">
                    Telemetry Live
                  </span>
                </div>

                {/* Custom high-fidelity bar graph */}
                <div className="h-44 flex items-end justify-between gap-4 pt-2">
                  {chartDays.map((v, i) => {
                    const pct = (v.value / 1200) * 100;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center group h-full justify-end">
                        <span className="text-[8px] font-mono text-[#1A1A18] opacity-0 group-hover:opacity-100 transition-opacity font-bold mb-1">
                          ${v.value}
                        </span>
                        <div
                          style={{ height: `${Math.max(10, pct)}%` }}
                          className="w-full bg-[#1A1A18] group-hover:bg-[#C9956A] transition-all relative"
                        >
                          <div className="absolute top-0 inset-x-0 h-0.5 bg-white/10"></div>
                        </div>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 mt-2 font-bold">
                          {v.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <span className="font-sans text-xs font-bold uppercase text-[#1A1A18] tracking-wide">Recent Acquired Transactions</span>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold hover:underline"
                  >
                    View All Transaction Logs →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 font-mono text-[8px] text-slate-400 uppercase tracking-wider">
                        <th className="p-3">Receipt ID</th>
                        <th className="p-3">Target Customer</th>
                        <th className="p-3">Amount total</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-sans">
                      {orders.slice(0, 3).map((o) => (
                        <tr key={o.orderNumber}>
                          <td className="p-3 font-mono font-bold text-[#1A1A18]">{o.orderNumber}</td>
                          <td className="p-3 truncate max-w-[120px]">{o.shippingAddress.firstName} {o.shippingAddress.lastName}</td>
                          <td className="p-3 font-mono font-bold">${o.total}</td>
                          <td className="p-3">
                            <span className={`inline-block px-2 py-0.5 text-[8px] font-mono font-bold uppercase rounded ${
                              o.status === 'shipped' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                              o.status === 'cancelled' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                              'bg-yellow-50 text-yellow-700 border border-yellow-105'
                            }`}>
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* Product CRUD Grid displays */}
          {activeTab === 'products' && !isFormOpen && (
            <div className="space-y-6 animate-fade-in">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 pb-3 gap-2">
                <div>
                  <h1 className="font-sans text-xl font-bold uppercase tracking-tight text-[#1A1A18]">Dynamic Product Registrar</h1>
                  <p className="font-sans text-xs text-slate-400">Add, alter, and delete KOVA active specimens in store tables.</p>
                </div>
                <button
                  id="admin-btn-add-product"
                  onClick={handleAddNewProductClick}
                  className="px-4 py-2 bg-[#C9956A] hover:bg-blue-600 font-bold text-xs uppercase tracking-widest text-white transition flex items-center gap-1 shadow"
                >
                  <Plus size={14} /> Inject New Specimen
                </button>
              </div>

              {/* Filters / Search panel */}
              <div className="flex flex-col sm:flex-row gap-3 bg-slate-50 border border-slate-200 p-4">
                <div className="relative flex-1 w-full">
                  <span className="absolute left-3 top-3 text-slate-400">
                    <Search size={14} />
                  </span>
                  <input
                    id="admin-product-search-input"
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full bg-white border border-slate-200 py-2.5 pl-9 pr-3 text-xs focus:outline-none focus:border-[#C9956A] text-[#1A1A18] placeholder-slate-400 rounded-none"
                    placeholder="Filter products catalog by code, brand, or name..."
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    id="admin-product-category-filter"
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="bg-white border border-slate-200 p-2.5 text-xs text-[#1A1A18] focus:outline-none focus:border-[#C9956A] rounded-none cursor-pointer"
                  >
                    <option value="all">All Category Domains</option>
                    <option value="apparel">Apparel Shells</option>
                    <option value="footwear">Footwear Models</option>
                    <option value="accessories">Modular Accessories</option>
                  </select>
                </div>
              </div>

              {/* Products Table */}
              <div className="border border-slate-200 overflow-x-auto bg-white shadow-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[#1A1A18] text-white font-mono text-[8.5px] uppercase tracking-wider border-b border-[#0f172a]">
                    <tr>
                      <th className="p-3">Product details</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Total Inventory Quota</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-705">
                    {filteredProducts.map((p) => {
                      const totalStock = p.variants.reduce((sum, v) => sum + v.stockQty, 0);
                      const primaryImg = p.images.find(img => img.isPrimary)?.url || p.images[0]?.url;
                      return (
                        <tr key={p.id} className="hover:bg-slate-50/50">
                          <td className="p-3 flex items-center gap-3">
                            <div className="h-10 w-10 rounded overflow-hidden flex-shrink-0 bg-slate-50 border border-slate-100 flex items-center justify-center">
                              <img
                                src={primaryImg}
                                alt={p.name}
                                className="h-full w-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div>
                              <p className="font-bold text-[#1A1A18] uppercase text-[11px]">{p.name}</p>
                              <p className="font-mono text-[9px] text-[#C9956A] lowercase tracking-tight mt-0.5">{p.id} ({p.brand})</p>
                            </div>
                          </td>
                          <td className="p-3">
                            <span className="font-mono text-[9.5px] uppercase text-slate-500">{p.category}</span>
                          </td>
                          <td className="p-3 font-mono font-bold text-[#1A1A18]">${p.basePrice}</td>
                          <td className="p-3 font-mono">
                            <span className={totalStock < 10 ? 'text-rose-600 font-bold' : ''}>
                              {totalStock} units
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-1.5">
                            <button
                              onClick={() => handleEditProductClick(p)}
                              className="p-1.5 border border-slate-200 text-slate-504 hover:text-[#C9956A] hover:bg-blue-50 transition"
                              title="Modify Specimen Records"
                            >
                              <Edit size={12} />
                            </button>
                            <button
                              onClick={() => handleDeleteProductClick(p.id, p.name)}
                              className="p-1.5 border border-slate-200 text-slate-504 hover:text-rose-600 hover:bg-rose-50 transition"
                              title="Exclusion from Catalog"
                            >
                              <Trash size={12} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* Form container if open */}
          {isFormOpen && (
            <div className="animate-fade-in border border-slate-200">
              <ProductEditForm
                product={editingProduct}
                onSave={handleProductSave}
                onCancel={() => { setIsFormOpen(false); setEditingProduct(null); }}
              />
            </div>
          )}

          {/* Orders log table tab with toggle to update status */}
          {activeTab === 'orders' && !isFormOpen && (
            <div className="space-y-6 animate-fade-in">
              
              <div className="border-b border-slate-100 pb-3">
                <h1 className="font-sans text-xl font-bold uppercase tracking-tight text-[#1A1A18]">Acquisitions Ledger</h1>
                <p className="font-sans text-xs text-slate-400">Complete listing of checkouts. Select order logs to transition statuses.</p>
              </div>

              {/* Quick Filters */}
              <div className="flex bg-slate-50 border border-slate-200 p-2 overflow-x-auto gap-1">
                <button
                  id="order-status-tab-all"
                  onClick={() => setOrderStatusFilter('all')}
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider font-mono font-bold transition ${
                    orderStatusFilter === 'all'
                      ? 'bg-[#1A1A18] text-white'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
                  }`}
                >
                  All Transactions ({orders.length})
                </button>
                <button
                  id="order-status-tab-pending"
                  onClick={() => setOrderStatusFilter('pending')}
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider font-mono font-bold transition ${
                    orderStatusFilter === 'pending'
                      ? 'bg-yellow-500 text-slate-900'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
                  }`}
                >
                  Pending ({pendingOrders.length})
                </button>
                <button
                  id="order-status-tab-shipped"
                  onClick={() => setOrderStatusFilter('shipped')}
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider font-mono font-bold transition ${
                    orderStatusFilter === 'shipped'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
                  }`}
                >
                  Shipped ({shippedOrders.length})
                </button>
                <button
                  id="order-status-tab-cancelled"
                  onClick={() => setOrderStatusFilter('cancelled')}
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider font-mono font-bold transition ${
                    orderStatusFilter === 'cancelled'
                      ? 'bg-rose-600 text-white'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
                  }`}
                >
                  Cancelled ({cancelledOrders.length})
                </button>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="p-12 text-center border border-dashed border-slate-200">
                  <p className="font-sans text-sm text-slate-400">Zero order receipts fulfill filter parameters.</p>
                </div>
              ) : (
                <div className="border border-slate-200 bg-white overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-[#1A1A18] text-white font-mono text-[8.5px] uppercase tracking-wider">
                        <tr>
                          <th className="p-3">Order Receipt ID</th>
                          <th className="p-3">Shipping Address details</th>
                          <th className="p-3">Checkout Date</th>
                          <th className="p-3">Total valuation</th>
                          <th className="p-3">Product specifications count</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Transition pipeline</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {filteredOrders.map((o) => (
                          <tr key={o.orderNumber} className="hover:bg-slate-50/50">
                            
                            {/* Order Number */}
                            <td className="p-3 font-mono font-bold text-[#1A1A18]">{o.orderNumber}</td>
                            
                            {/* Shipping address details */}
                            <td className="p-3">
                              <p className="font-sans font-bold text-slate-800">{o.shippingAddress.firstName} {o.shippingAddress.lastName}</p>
                              <p className="text-[10px] text-slate-400 leading-tight">
                                {o.shippingAddress.address}, {o.shippingAddress.city} {o.shippingAddress.zip}
                              </p>
                            </td>

                            {/* Date */}
                            <td className="p-3 font-mono text-slate-500">{o.date}</td>

                            {/* Val */}
                            <td className="p-3 font-mono font-black text-[#1A1A18]">${o.total}</td>

                            {/* Item Count */}
                            <td className="p-3 font-sans text-slate-500">
                              {o.items.reduce((acc, current) => acc + current.quantity, 0)} units
                            </td>

                            {/* Badge */}
                            <td className="p-3">
                              <span className={`inline-block px-2.5 py-0.5 text-[8.5px] font-mono font-bold uppercase rounded ${
                                o.status === 'shipped' ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' :
                                o.status === 'cancelled' ? 'bg-rose-50 text-rose-700 border border-rose-150' :
                                'bg-yellow-50 text-yellow-700 border border-yellow-150'
                              }`}>
                                {o.status}
                              </span>
                            </td>

                            {/* Option list toggle status */}
                            <td className="p-3 text-right">
                              <select
                                value={o.status || 'pending'}
                                onChange={(e) => {
                                  updateOrderStatus(o.orderNumber, e.target.value as any);
                                  alert(`Transition complete: Reciept "${o.orderNumber}" state set to "${e.target.value}".`);
                                }}
                                className="bg-[#1A1A18] text-white hover:bg-[#C9956A] text-[9.5px] font-mono font-black py-1.5 px-3 uppercase tracking-wider focus:outline-none cursor-pointer"
                              >
                                <option value="pending">PENDING</option>
                                <option value="shipped">SHIPPED</option>
                                <option value="cancelled">CANCELLED</option>
                              </select>
                            </td>

                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Customers Logs Tab */}
          {activeTab === 'customers' && !isFormOpen && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-100 pb-3">
                <h1 className="font-sans text-xl font-bold uppercase tracking-tight text-[#1A1A18]">KOVA Customer Registry</h1>
                <p className="font-sans text-xs text-slate-400">Roster of registered client terminals and active credentials.</p>
              </div>

              <div className="border border-slate-200 bg-white overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[#1A1A18] text-white font-mono text-[8.5px] uppercase tracking-wider">
                    <tr>
                      <th className="p-3">Client details</th>
                      <th className="p-3">Login terminal</th>
                      <th className="p-3">Joined date</th>
                      <th className="p-3">Completed checkouts</th>
                      <th className="p-3 text-right">Authorized Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {customers.map((c) => (
                      <tr key={c.email}>
                        <td className="p-3">
                          <p className="font-sans font-bold text-slate-800">{c.name}</p>
                        </td>
                        <td className="p-3 font-mono text-slate-500">{c.email}</td>
                        <td className="p-3 font-mono text-slate-450">{c.joined}</td>
                        <td className="p-3 font-mono">{c.ordersCount} sessions</td>
                        <td className="p-3 text-right">
                          <span className={`inline-block px-2.5 py-0.5 text-[8.5px] font-mono font-bold uppercase tracking-widest rounded ${
                            c.role === 'admin'
                              ? 'bg-blue-50 text-[#C9956A] border border-blue-150 font-black'
                              : 'bg-slate-50 text-slate-500 border border-slate-150'
                          }`}>
                            {c.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Settings Logs Tab */}
          {activeTab === 'settings' && !isFormOpen && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-100 pb-3">
                <h1 className="font-sans text-xl font-bold uppercase tracking-tight text-[#1A1A18]">Studio Sandbox Control Panel</h1>
                <p className="font-sans text-xs text-slate-400">Telemetry controls, storage resets, and dev tools.</p>
              </div>

              <div className="border border-slate-200 p-6 bg-white space-y-6 rounded-xl shadow-xs">
                <div>
                  <h3 className="font-sans text-sm font-extrabold text-[#1A1A18] uppercase tracking-wide">Storage and Initialization Defaults</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Flush custom configurations or reload from factory defaults.</p>
                  
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        if (confirm('Action requested: Clear and restore products, orders, and cart cache back to default seeds?')) {
                          localStorage.clear();
                          alert('Database flushed. Reloading application environment.');
                          window.location.reload();
                        }
                      }}
                      className="px-4 py-2 border.5 border-rose-600 hover:bg-rose-600 hover:text-white text-rose-500 transition font-mono text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                    >
                      <RotateCcw className="inline mr-2" size={12} /> Flush Database Cache
                    </button>

                    <button
                      onClick={() => {
                        if (confirm('Action requested: Restore the pristine brand catalog (Nike, Adidas, Puma, Rolex, Prada, etc.)? Your custom additions/modifications will be overwritten.')) {
                          resetCatalog();
                          alert('Pristine Brand Catalog successfully synchronized! View your storefront to see the real-world premium products.');
                        }
                      }}
                      className="px-4 py-2 border border-[#C9956A] bg-[#C9956A]/5 hover:bg-[#C9956A] hover:text-white text-[#C9956A] transition font-mono text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                    >
                      <RotateCcw className="inline mr-2" size={12} /> Sync with Brand Catalog
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-2">
                  <h3 className="font-sans text-sm font-extrabold text-[#1A1A18] uppercase tracking-wide">Developer Telemetry Information</h3>
                  <div className="bg-slate-50 p-4 font-mono text-[10px] text-slate-550 space-y-1 rounded border border-slate-200">
                    <p>PORT BINDING: 3000</p>
                    <p>CONTAINER PLATFORM: CLOUD RUN SANDBOX</p>
                    <p>FRAMEWORK: VITE + REACT (V19.0.1)</p>
                    <p>STORAGE MODE: LOCALSTORAGE SYNC</p>
                    <p>CLOUDINARY ROUTE: CLOUDINARY_SECURE_API_UPLOAD_MOCK</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Dynamic developer ribbon footer */}
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest border-t border-slate-100 pt-5 mt-8 flex flex-col sm:flex-row justify-between gap-1">
          <span>KOVA LAB CATALOG ENGINE • SECURE PANEL</span>
          <span>CURRENT LOCAL TIME: {new Date().toLocaleTimeString()}</span>
        </div>
      </main>

    </div>
  );
}
