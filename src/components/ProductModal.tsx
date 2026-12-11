'use client';

import { useState } from 'react';
import { X, ShoppingBag, CheckCircle2, Plus, Minus } from 'lucide-react';
import { Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { locale, addToCart } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const images = product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImage = images[selectedImageIdx] ?? images[0];
  const discount = getDiscountPercent(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141c24]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#e5dacb] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white/90 p-2 text-[#1f2a37] shadow-md hover:bg-[#f1e9df]"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-[#faf6f0] p-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage}
              alt={product.name[locale]}
              className="h-full w-full object-cover"
            />
            {discount && (
              <span className="absolute left-3 top-3 rounded-full bg-[#c96f53] px-3 py-1 text-xs font-extrabold text-white">
                -{discount}%
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-6 gap-2">
              {images.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative aspect-square cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                    idx === selectedImageIdx
                      ? 'border-[#c96f53] ring-2 ring-[#c96f53]/25'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${product.name[locale]} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4a7c73]">
            HEORSHE · {product.sku}
          </span>
          <h2 className="mt-1 text-2xl font-extrabold leading-tight text-[#1f2a37]">
            {product.name[locale]}
          </h2>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold text-[#c96f53]">
              {formatMNT(product.priceMnt)}
            </span>
            {product.originalPriceMnt && (
              <span className="text-sm text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#425266]">
            {product.description[locale]}
          </p>

          <ul className="mt-4 space-y-2">
            {product.highlights[locale].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[#2b3a4a]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4a7c73]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-3 pt-6">
            <div className="inline-flex items-center rounded-xl border border-[#dfd2c0] bg-[#faf7f2]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="cursor-pointer px-3 py-2.5 text-[#1f2a37] hover:bg-[#efe6da]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="cursor-pointer px-3 py-2.5 text-[#1f2a37] hover:bg-[#efe6da]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(product, qty);
                onClose();
              }}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#c96f53] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#a9563c]"
            >
              <ShoppingBag className="h-4 w-4" />
              {locale === 'mn' ? 'Сагслах' : 'Add to Cart'} ·{' '}
              {formatMNT(product.priceMnt * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
