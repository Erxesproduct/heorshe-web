'use client';

import { ShoppingBag, Eye } from 'lucide-react';
import { Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { locale, addToCart } = useStore();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5dacb] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#c96f53] hover:shadow-md">
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[4/3.8] cursor-pointer overflow-hidden bg-[#f5efe7]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name[locale]}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {discount && (
          <span className="absolute left-3 top-3 rounded-full bg-[#c96f53] px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
            -{discount}%
          </span>
        )}

        {!discount && product.bestseller && (
          <span className="absolute left-3 top-3 rounded-full bg-[#1f2a37]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#f3c2b0] shadow-xs">
            {locale === 'mn' ? 'Онцлох' : 'Popular'}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1f2a37] shadow-xs transition hover:bg-[#1f2a37] hover:text-white"
          aria-label={locale === 'mn' ? 'Дэлгэрэнгүй' : 'Quick view'}
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#4a7c73]">
          {product.sku}
        </p>
        <h3
          onClick={() => onQuickView(product)}
          className="mt-1 line-clamp-2 cursor-pointer text-sm font-bold text-[#1f2a37] group-hover:text-[#c96f53]"
        >
          {product.name[locale]}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="text-base font-extrabold text-[#1f2a37]">
              {formatMNT(product.priceMnt)}
            </p>
            {product.originalPriceMnt && (
              <p className="text-xs text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1f2a37] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#c96f53]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {locale === 'mn' ? 'Сагслах' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
