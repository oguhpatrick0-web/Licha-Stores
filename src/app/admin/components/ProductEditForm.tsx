/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, ProductVariant } from '../../../types';
import { Sparkles, Upload, X, Check, Eye } from 'lucide-react';

interface ProductEditFormProps {
  product?: Product | null; // Null if creating
  onSave: (product: Product) => void;
  onCancel: () => void;
}

export default function ProductEditForm({ product, onSave, onCancel }: ProductEditFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    category: 'apparel',
    brand: 'KOVA Lab',
    basePrice: 0,
    compareAtPrice: 0,
    description: '',
    isFeatured: false,
    isNew: false,
  });

  const [images, setImages] = useState<{ url: string; altText: string; isPrimary: boolean }[]>([]);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [activeTab, setActiveTab] = useState<'info' | 'images' | 'variants'>('info');

  const [manualImageUrl, setManualImageUrl] = useState('');
  const [manualImageAlt, setManualImageAlt] = useState('');

  // Image Upload States
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  // Load product if editing
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        slug: product.slug,
        category: product.category,
        brand: product.brand,
        basePrice: product.basePrice,
        compareAtPrice: product.compareAtPrice || 0,
        description: product.description,
        isFeatured: !!product.isFeatured,
        isNew: !!product.isNew,
      });
      setImages(product.images || []);
      setVariants(product.variants || []);
    } else {
      // Default sample variants for new product
      setVariants([
        { sku: `NEW-PROD-M`, color: 'Matte Charcoal', size: 'M', stockQty: 12 },
        { sku: `NEW-PROD-L`, color: 'Matte Charcoal', size: 'L', stockQty: 8 }
      ]);
    }
  }, [product]);

  // Handle URL slug generation from name
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');
    setFormData((prev) => ({ ...prev, name: val, slug: generatedSlug }));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const simulateCloudinaryUpload = (file: File) => {
    setIsUploading(true);
    setUploadProgress(10);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Add custom uploaded image
            const mockSecureUrl = `https://res.cloudinary.com/demo/image/upload/v1234567890/kova_${Date.now()}.jpg`;
            setImages((prevImages) => [
              ...prevImages,
              { url: mockSecureUrl, altText: file.name, isPrimary: prevImages.length === 0 },
            ]);
            setIsUploading(false);
            setUploadProgress(0);
          }, 350);
          return 100;
        }
        return prev + 30;
      });
    }, 200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateCloudinaryUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateCloudinaryUpload(e.target.files[0]);
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSetPrimaryImage = (indexToSet: number) => {
    setImages((prev) =>
      prev.map((img, idx) => ({
        ...img,
        isPrimary: idx === indexToSet,
      }))
    );
  };

  const handleAddVariant = () => {
    const color = 'Midnight Navy';
    const size = 'M';
    const sku = `${formData.slug.toUpperCase() || 'PROD'}-${color.substring(0, 3).toUpperCase()}-${size}`;
    setVariants((prev) => [
      ...prev,
      { sku, color, size, stockQty: 10 }
    ]);
  };

  const handleVariantChange = (index: number, field: keyof ProductVariant, value: any) => {
    setVariants((prev) =>
      prev.map((v, i) => {
        if (i === index) {
          return { ...v, [field]: value };
        }
        return v;
      })
    );
  };

  const handleRemoveVariant = (index: number) => {
    setVariants((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const savedProduct: Product = {
      id: product?.id || `prod-${Date.now()}`,
      name: formData.name,
      slug: formData.slug || 'product-slug',
      description: formData.description,
      category: formData.category,
      brand: formData.brand,
      basePrice: Number(formData.basePrice),
      compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : undefined,
      images: images.length > 0 ? images : [{ url: 'https://picsum.photos/seed/placeholder/600/400', altText: formData.name, isPrimary: true }],
      variants: variants.length > 0 ? variants : [{ sku: `${formData.slug || 'PROD'}-UNIS`, color: 'Default', size: 'One Size', stockQty: 10 }],
      rating: product?.rating || 5.0,
      reviewCount: product?.reviewCount || 0,
    };

    onSave(savedProduct);
  };

  return (
    <div id="product-edit-form-stage" className="bg-white border border-slate-200">
      <div className="border-b border-slate-200 p-6 flex items-center justify-between">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#C9956A] font-bold">
            {product ? 'MODIFICATION MODE' : 'INITIALIZATION STAGE'}
          </span>
          <h2 className="text-lg font-extrabold uppercase text-[#1A1A18] tracking-tight mt-1">
            {product ? `Edit: ${product.name}` : 'Catalog Integration'}
          </h2>
        </div>
        <button
          onClick={onCancel}
          className="text-slate-400 hover:text-slate-700 transition"
        >
          <X size={18} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50">
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-r border-slate-200 transition ${
            activeTab === 'info'
              ? 'bg-white text-[#C9956A] border-b-2 border-b-[#C9956A]'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
          }`}
        >
          01 / General Specifications
        </button>
        <button
          onClick={() => setActiveTab('images')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-r border-slate-200 transition ${
            activeTab === 'images'
              ? 'bg-white text-[#C9956A] border-b-2 border-b-[#C9956A]'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
          }`}
        >
          02 / Optical Media ({images.length})
        </button>
        <button
          onClick={() => setActiveTab('variants')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition ${
            activeTab === 'variants'
              ? 'bg-white text-[#C9956A] border-b-2 border-b-[#C9956A]'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-805'
          }`}
        >
          03 / Dimensions &amp; Stock
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        
        {activeTab === 'info' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                  Product Label *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleNameChange}
                  className="w-full border border-slate-200 p-2.5 text-xs font-sans focus:outline-none focus:border-[#C9956A] rounded-none text-[#1A1A18]"
                  placeholder="e.g. Kova Tech Shell Jacket"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                  System URL Slug *
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                  className="w-full border border-slate-200 p-2.5 text-xs font-mono focus:outline-none focus:border-[#C9956A] rounded-none text-slate-700 bg-slate-50/50"
                  placeholder="e.g. kova-tech-shell-jacket"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                  Collection Branch Line
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full border border-slate-200 p-2.5 text-xs font-sans focus:outline-none focus:border-[#C9956A] rounded-none text-[#1A1A18] bg-white"
                >
                  <option value="apparel">Apparel Shells</option>
                  <option value="footwear">Footwear Models</option>
                  <option value="accessories">Modular Accessories</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                  Brand Studio Origin
                </label>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                  className="w-full border border-slate-200 p-2.5 text-xs-sans focus:outline-none focus:border-[#C9956A] rounded-none text-[#1A1A18]"
                  placeholder="e.g. KOVA Lab"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                  Acquisition Standard Valuation (USD) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-xs font-mono text-slate-400">$</span>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.basePrice || ''}
                    onChange={(e) => setFormData((prev) => ({ ...prev, basePrice: Number(e.target.value) }))}
                    className="w-full border border-slate-200 py-2.5 pl-8 pr-3 text-xs font-mono focus:outline-none focus:border-[#C9956A] rounded-none text-[#1A1A18]"
                    placeholder="250"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                  Original Reference Compare At Valuation (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-xs font-mono text-slate-400">$</span>
                  <input
                    type="number"
                    value={formData.compareAtPrice || ''}
                    onChange={(e) => setFormData((prev) => ({ ...prev, compareAtPrice: Number(e.target.value) }))}
                    className="w-full border border-slate-200 py-2.5 pl-8 pr-3 text-xs font-mono focus:outline-none focus:border-[#C9956A] rounded-none text-[#1A1A18]"
                    placeholder="320"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                Technical Blueprint Notes / Description
              </label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                className="w-full border border-slate-200 p-2.5 text-xs font-sans focus:outline-none focus:border-[#C9956A] rounded-none text-[#1A1A18]"
                placeholder="Detail high-density composite weaves, coating systems, weight indexes..."
              />
            </div>

            {/* Checkboxes */}
            <div className="flex flex-col sm:flex-row gap-6 pt-2 border-t border-slate-100">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))}
                  className="h-4 w-4 rounded-none border-slate-300 text-[#C9956A] focus:ring-[#C9956A]"
                />
                <span className="font-sans text-xs font-bold text-[#1A1A18] uppercase tracking-wider">
                  Promote to Headlining Showcase
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.isNew}
                  onChange={(e) => setFormData((prev) => ({ ...prev, isNew: e.target.checked }))}
                  className="h-4 w-4 rounded-none border-slate-300 text-[#C9956A] focus:ring-[#C9956A]"
                />
                <span className="font-sans text-xs font-bold text-[#1A1A18] uppercase tracking-wider">
                  Signal as "NEW DROP" Specimen
                </span>
              </label>
            </div>
          </div>
        )}

        {activeTab === 'images' && (
          <div className="space-y-6">
            
            {/* Drag & Drop File Upload Stage - Calls mock API & Cloudinary */}
            <div className="space-y-2">
              <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500">
                Media Dispatcher (Save to product_images via Cloudinary Secure API)
              </label>

              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed p-8 text-center transition-all bg-slate-50/50 hover:bg-slate-50 ${
                  dragActive ? 'border-[#C9956A] bg-[#C9956A]/5' : 'border-slate-300'
                } relative`}
              >
                {isUploading ? (
                  <div className="space-y-3 py-4">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-b-[#C9956A] opacity-90"></div>
                    </div>
                    <div className="text-xs font-sans font-bold text-[#1A1A18] uppercase tracking-wider">
                      UPLOADING SPECIMEN TO CLOUDINARY... ({uploadProgress}%)
                    </div>
                    <div className="w-48 mx-auto h-1.5 bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-[#C9956A] transition-all duration-200"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs font-sans font-extrabold text-[#1A1A18] uppercase tracking-widest">
                      Drag optical file here or click to select
                    </p>
                    <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      PNG, JPG, OR JPEG formats accepted -- Auto Optimized inside CDN
                    </p>
                    <label className="inline-block mt-3 px-4 py-2 border border-[#1A1A18] text-[#1A1A18] font-bold text-[10px] uppercase tracking-widest cursor-pointer hover:bg-[#1A1A18] hover:text-white transition">
                      Locate File
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileInput}
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Manual Image URL Input Section */}
            <div className="p-4 bg-slate-50 border border-slate-200 space-y-3">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#C9956A] font-bold">
                Or, Manually Paste Real-World Image URL
              </span>
              <p className="text-[10px] text-slate-400 font-sans -mt-1">
                Paste any live URL from premium brand catalogs, Unsplash, or public CDNs.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="url"
                  placeholder="Paste Image URL (e.g. https://images.unsplash.com/...)"
                  value={manualImageUrl}
                  onChange={(e) => setManualImageUrl(e.target.value)}
                  className="w-full border border-slate-200 p-2.5 text-xs font-sans focus:outline-none focus:border-[#C9956A] bg-white text-[#1A1A18]"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Short description (e.g. Front Angle View)"
                    value={manualImageAlt}
                    onChange={(e) => setManualImageAlt(e.target.value)}
                    className="flex-1 border border-slate-200 p-2.5 text-xs font-sans focus:outline-none focus:border-[#C9956A] bg-white text-[#1A1A18]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!manualImageUrl) return;
                      setImages((prev) => [
                        ...prev,
                        { url: manualImageUrl, altText: manualImageAlt || 'Product Image View', isPrimary: prev.length === 0 }
                      ]);
                      setManualImageUrl('');
                      setManualImageAlt('');
                    }}
                    className="px-4 py-2 bg-[#C9956A] hover:bg-blue-700 text-white font-bold text-[10px] uppercase tracking-widest transition cursor-pointer shrink-0"
                  >
                    Add URL
                  </button>
                </div>
              </div>
            </div>

            {/* Grid of uploaded images */}
            {images.length > 0 && (
              <div className="space-y-3">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  Media Roster ({images.length} Loaded)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <div
                      key={idx}
                      className={`group/item border relative aspect-[4/3] bg-white transition hover:ring-1 hover:ring-[#C9956A] ${
                        img.isPrimary ? 'border-2 border-[#C9956A]' : 'border-slate-200'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.altText}
                        className="w-full h-full object-cover"
                      />
                      {img.isPrimary && (
                        <span className="absolute top-2 left-2 bg-[#C9956A] text-white font-sans text-[8px] font-extrabold tracking-widest uppercase px-1.5 py-0.5">
                          PRIMARY
                        </span>
                      )}
                      
                      {/* Control Panel Overlay */}
                      <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover/item:opacity-100 transition-opacity flex flex-col justify-between p-2">
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="self-end bg-rose-600/90 hover:bg-rose-600 text-white p-1 rounded-none"
                          title="Erase Image Frame"
                        >
                          <X size={12} />
                        </button>
                        
                        <div className="space-y-1">
                          <p className="text-[8px] font-mono text-slate-350 truncate">{img.altText || 'No Alt text set'}</p>
                          {!img.isPrimary && (
                            <button
                              type="button"
                              onClick={() => handleSetPrimaryImage(idx)}
                              className="text-[8px] font-sans font-bold uppercase tracking-wider bg-white text-[#1A1A18] w-full py-1 hover:bg-[#C9956A] hover:text-white transition"
                            >
                              Assign Primary
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'variants' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500">
                Sku Specifications & Stock Quota Roster
              </label>
              <button
                type="button"
                onClick={handleAddVariant}
                className="px-3 py-1.5 border border-[#C9956A] hover:bg-[#C9956A]/5 text-[#C9956A] font-bold text-[9px] uppercase tracking-widest transition"
              >
                + Inject New Frame Variant
              </button>
            </div>

            {variants.length === 0 ? (
              <div className="p-8 border border-dashed border-slate-200 text-center">
                <p className="text-xs font-sans text-slate-400">No Custom SKUs registered. Defaults to catalog standards.</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-2">
                {variants.map((v, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-slate-50 border border-slate-200 relative items-center">
                    
                    {/* SKU Code */}
                    <div className="sm:col-span-4">
                      <label className="block text-[8px] font-mono uppercase text-slate-400 mb-0.5">SKU System Identifier</label>
                      <input
                        type="text"
                        required
                        value={v.sku}
                        onChange={(e) => handleVariantChange(idx, 'sku', e.target.value)}
                        className="w-full border border-slate-200 p-1.5 text-[10px] font-mono focus:outline-none bg-white font-semibold text-slate-700"
                      />
                    </div>

                    {/* Color Accent */}
                    <div className="sm:col-span-3">
                      <label className="block text-[8px] font-mono uppercase text-slate-400 mb-0.5">Color Hue</label>
                      <input
                        type="text"
                        required
                        value={v.color}
                        onChange={(e) => handleVariantChange(idx, 'color', e.target.value)}
                        className="w-full border border-slate-200 p-1.5 text-[10px] font-sans focus:outline-none bg-white text-[#1A1A18]"
                      />
                    </div>

                    {/* Size Dim */}
                    <div className="sm:col-span-2">
                      <label className="block text-[8px] font-mono uppercase text-slate-400 mb-0.5">Sizing</label>
                      <input
                        type="text"
                        required
                        value={v.size}
                        onChange={(e) => handleVariantChange(idx, 'size', e.target.value)}
                        className="w-full border border-slate-200 p-1.5 text-[10px] font-sans focus:outline-none bg-white text-[#1A1A18]"
                      />
                    </div>

                    {/* Stock Qty */}
                    <div className="sm:col-span-2">
                      <label className="block text-[8px] font-mono uppercase text-slate-400 mb-0.5">Stock Qty</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={v.stockQty}
                        onChange={(e) => handleVariantChange(idx, 'stockQty', Number(e.target.value))}
                        className="w-full border border-slate-200 p-1.5 text-[10px] font-mono focus:outline-none bg-white text-[#1A1A18]"
                      />
                    </div>

                    {/* Delete Icon */}
                    <div className="sm:col-span-1 text-center pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => handleRemoveVariant(idx)}
                        className="text-slate-400 hover:text-rose-500 transition"
                      >
                        <X size={14} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Buttons Action Segment */}
        <div className="flex items-center justify-end gap-3.5 pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-slate-200 font-bold text-xs uppercase tracking-widest text-[#1A1A18] hover:bg-slate-50 transition"
          >
            Abort Changes
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-[#1A1A18] hover:bg-[#C9956A] text-white font-bold text-xs uppercase tracking-widest transition flex items-center gap-2 shadow"
          >
            <Check size={13} strokeWidth={3} />
            Commit Record Specimen
          </button>
        </div>

      </form>
    </div>
  );
}
