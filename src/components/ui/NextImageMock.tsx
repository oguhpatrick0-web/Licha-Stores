/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

interface NextImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src?: string | null;
  alt?: string;
  productName?: string;
  fill?: boolean;
}

export default function NextImage({
  src,
  alt = 'Product Specimen',
  productName = 'KOVA Piece',
  className = '',
  fill,
  ...props
}: NextImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError || !src) {
    return (
      <div
        id="image-fallback-container"
        className={`flex flex-col items-center justify-center bg-[#1A1A18] text-slate-100 p-4 text-center select-none ${
          fill ? 'absolute inset-0 w-full h-full' : 'w-full h-full min-h-[160px]'
        } ${className}`}
      >
        <span className="font-sans text-[9px] font-black tracking-widest text-[#C9956A] uppercase mb-1">KOVA FABRIC LAB</span>
        <span className="font-sans text-xs font-bold tracking-tight text-white line-clamp-2 px-2 uppercase">
          {productName}
        </span>
        <span className="font-mono text-[8px] text-slate-400 mt-2 uppercase tracking-widest opacity-60">SPECIMEN OFFLINE</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      className={`${fill ? 'absolute inset-0 w-full h-full' : 'w-full h-auto'} ${className}`}
      alt={alt}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
