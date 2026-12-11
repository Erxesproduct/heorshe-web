'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';

function ProductsContent() {
  const { locale } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get('category') || 'all';
  const saleOnly = searchParams.get('sale') === 'true';
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const setCategory = (slug: string) => {
    if (slug === 'all') {
      router.push('/products');
    } else if (slug === 'sale') {
      router.push('/products?sale=true');
    } else {
      router.push(`/products?category=${slug}`);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const saleMatch =
        !saleOnly || Boolean(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt);
      const catMatch =
        initialCategory === 'all' || p.categories.includes(initialCategory);
      const qMatch =
        !q ||
        p.name.mn.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return saleMatch && catMatch && qMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [initialCategory, saleOnly, query, sortBy]);

  return (
    <div className="mx-auto max-w-[1560px] px-4 py-8 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 border-b border-[#e5dacb] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#c96f53]">
            HEORSHE Mongolia (official)
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#1f2a37]">
            {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'All Products'}
          </h1>
          <p className="mt-1 text-sm text-[#425266]">
            {locale === 'mn'
              ? `Нийт ${filtered.length} бүтээгдэхүүн харагдаж байна`
              : `Showing ${filtered.length} products`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d7b8c]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === 'mn' ? 'Бүтээгдэхүүн хайх...' : 'Search products...'}
              className="w-full rounded-full border border-[#dfd2c0] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1f2a37] outline-none focus:border-[#c96f53]"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd2c0] bg-white px-3.5 py-2 text-xs font-bold text-[#1f2a37]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#c96f53]" />
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              className="bg-transparent outline-none"
            >
              <option value="featured">
                {locale === 'mn' ? 'Эрэлттэй нь эхэндээ' : 'Featured'}
              </option>
              <option value="price-asc">
                {locale === 'mn' ? 'Үнэ: Багаас их рүү' : 'Price: Low to High'}
              </option>
              <option value="price-desc">
                {locale === 'mn' ? 'Үнэ: Ихээс бага руу' : 'Price: High to Low'}
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
            initialCategory === 'all' && !saleOnly
              ? 'bg-[#1f2a37] text-white'
              : 'border border-[#e5dacb] bg-white text-[#1f2a37] hover:bg-[#f1e9df]'
          }`}
        >
          {locale === 'mn' ? 'Бүгд' : 'All'} ({PRODUCTS.length})
        </button>
        <button
          type="button"
          onClick={() => setCategory('sale')}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
            saleOnly
              ? 'bg-[#d46b4c] text-white'
              : 'border border-[#f0c7b7] bg-[#fdf1e8] text-[#b35235] hover:bg-[#fae2d2]'
          }`}
        >
          {locale === 'mn' ? 'Хямдралтай' : 'Discounted'} (
          {PRODUCTS.filter((p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt).length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = PRODUCTS.filter((p) => p.categories.includes(cat.slug)).length;
          const active = initialCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategory(cat.slug)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-[#c96f53] text-white'
                  : 'border border-[#e5dacb] bg-white text-[#1f2a37] hover:bg-[#f1e9df]'
              }`}
            >
              {cat.name[locale]} ({count})
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setSelectedProduct}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 rounded-3xl border border-[#e5dacb] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#1f2a37]">
            {locale === 'mn'
              ? 'Хайлтад тохирох бүтээгдэхүүн олдсонгүй.'
              : 'No matching products found.'}
          </p>
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1560px] px-4 py-12 sm:px-8 lg:px-10">
          Loading catalog...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
