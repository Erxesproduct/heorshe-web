'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  ShoppingBag,
  Radio,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { formatMNT } from '@/lib/erxes';

const SPOTLIGHT_IDS = ['hs-533521', 'hs-533494', 'hs-533518'];
const SPECIAL_PICK_ID = 'hs-533488';
const SUGGESTED_IDS = ['hs-565885', 'hs-533492', 'hs-533493'];

export default function HomePage() {
  const { locale, addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const bestsellersScrollRef = useRef<HTMLDivElement | null>(null);

  const spotlightProducts = SPOTLIGHT_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0],
  );
  const heroProduct = spotlightProducts[spotlightIndex];

  const bestsellerProducts = PRODUCTS.filter((p) => p.bestseller);
  const specialPick =
    PRODUCTS.find((p) => p.id === SPECIAL_PICK_ID) ?? PRODUCTS[0];

  const suggestedProducts = SUGGESTED_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id),
  ).filter((item): item is Product => Boolean(item));

  const scrollRow = (direction: 'left' | 'right') => {
    const el = bestsellersScrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Hero Spotlight Bento */}
      <section className="mx-auto max-w-[1560px] px-4 pt-6 pb-8 sm:px-8 lg:px-10">
        <div className="hs-hero-surface relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-[#1f2a37]/20">
          <div className="hs-hero-grid pointer-events-none absolute inset-0" />

          <div className="relative grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="animate-hs-fade space-y-6 text-white lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#f4c6b5] backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#f0a58b]" />
                {locale === 'mn'
                  ? 'АНУ-ын HEORSHE брэнд · Монгол дахь албан ёсны дэлгүүр'
                  : 'US HEORSHE Brand · Official Mongolia Store'}
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.08]">
                {locale === 'mn' ? (
                  <>
                    Хүүхдийн тань өсөлт бүрт{' '}
                    <span className="text-[#f4b39b]">100% аюулгүй</span>{' '}
                    <span className="text-[#99d8cc]">силикон хэрэглэл.</span>
                  </>
                ) : (
                  <>
                    Gentle,{' '}
                    <span className="text-[#f4b39b]">100% BPA-free</span>{' '}
                    silicone essentials for{' '}
                    <span className="text-[#99d8cc]">every milestone.</span>
                  </>
                )}
              </h1>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c96f53] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#c96f53]/30 transition hover:bg-[#b55e43]"
                >
                  {locale === 'mn' ? 'Бүх бүтээгдэхүүн үзэх' : 'Shop All Products'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#1f2a37]"
                >
                  {locale === 'mn' ? '5 салбарын байршил' : '5 Store Locations'}
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-white">{PRODUCTS.length}</p>
                  <p className="text-[11px] text-[#cbd4de]">
                    {locale === 'mn' ? 'Албан ёсны бараа' : 'Official items'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-[#f4b39b]">5</p>
                  <p className="text-[11px] text-[#cbd4de]">
                    {locale === 'mn' ? 'УБ & Эрдэнэт салбар' : 'UB & Erdenet stores'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-[#99d8cc]">BPA-Free</p>
                  <p className="text-[11px] text-[#cbd4de]">
                    {locale === 'mn' ? 'Хүнсний силикон' : 'Food-grade silicone'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Spotlight Bento */}
            <div className="grid grid-cols-12 gap-3 lg:col-span-6">
              <div className="relative col-span-12 aspect-[4/4.2] overflow-hidden rounded-3xl bg-white shadow-xl sm:col-span-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name[locale]}
                  className="h-full w-full object-cover transition duration-500"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
                  <span className="rounded-full bg-[#1f2a37]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                    HEORSHE USA
                  </span>
                </div>

                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#1f2a37]/90 p-3.5 text-white backdrop-blur-md">
                  <p className="line-clamp-1 text-sm font-extrabold">
                    {heroProduct.name[locale]}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-lg font-extrabold text-white">
                      {formatMNT(heroProduct.priceMnt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(heroProduct)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#c96f53] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#b55e43]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {locale === 'mn' ? 'Сагслах' : 'Add'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-span-12 grid grid-cols-3 gap-3 sm:col-span-4 sm:grid-cols-1">
                {spotlightProducts.map((item, idx) => {
                  const active = idx === spotlightIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      className={`group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-2 bg-white text-left transition sm:aspect-auto sm:h-full ${
                        active
                          ? 'border-[#f4b39b] ring-2 ring-[#f4b39b]/40'
                          : 'border-white/20 opacity-85 hover:opacity-100'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name[locale]}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1f2a37]/90 via-[#1f2a37]/55 to-transparent p-2">
                        <p className="truncate text-[11px] font-bold text-white">
                          {item.name[locale]}
                        </p>
                        <p className="text-[10px] font-bold text-[#f4c6b5]">
                          {formatMNT(item.priceMnt)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto max-w-[1560px] px-4 py-8 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#c96f53]">
              {locale === 'mn' ? 'Өсөлтийн үе шатаар' : 'Shop by Growth Stage'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
              {locale === 'mn' ? 'Ангилал' : 'Categories'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#c96f53] hover:text-[#1f2a37]"
          >
            {locale === 'mn'
              ? `Бүх ${PRODUCTS.length} бүтээгдэхүүн →`
              : `All ${PRODUCTS.length} items →`}
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-7">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categories.includes(cat.slug)).length;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#e5dacb] bg-white/95 shadow-xs transition hover:-translate-y-0.5 hover:border-[#c96f53] hover:shadow-md"
              >
                <div className="aspect-square overflow-hidden bg-[#f5efe7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name[locale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 text-center">
                  <p className="truncate text-xs font-extrabold text-[#1f2a37] group-hover:text-[#c96f53]">
                    {cat.name[locale]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6d7b8c]">
                    {count} {locale === 'mn' ? 'бараа' : 'items'}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bestsellers Carousel */}
      <section className="hs-band-warm border-y border-[#e5dacb] py-12">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#c96f53]">
                {locale === 'mn' ? 'Ээжүүдийн сонголт' : 'Most Loved by Parents'}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
                {locale === 'mn' ? 'Эрэлттэй бүтээгдэхүүнүүд' : 'Bestsellers'}
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-bold text-[#1f2a37] hover:text-[#c96f53]"
            >
              {locale === 'mn' ? 'Бүгдийг үзэх →' : 'View all →'}
            </Link>
          </div>

          <div className="relative mt-6">
            <button
              type="button"
              onClick={() => scrollRow('left')}
              aria-label="Scroll left"
              className="absolute -left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#dfd2c0] bg-white/95 text-[#1f2a37] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#1f2a37] hover:text-white sm:-left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={bestsellersScrollRef}
              className="hs-no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 py-1 scroll-smooth"
            >
              {bestsellerProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-[260px] shrink-0 snap-start sm:w-[275px] lg:w-[285px]"
                >
                  <ProductCard product={product} onQuickView={setSelectedProduct} />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollRow('right')}
              aria-label="Scroll right"
              className="absolute -right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#dfd2c0] bg-white/95 text-[#1f2a37] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#1f2a37] hover:text-white sm:-right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Special Pick & Suggested */}
      <section className="mx-auto max-w-[1560px] px-4 py-12 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4a7c73]">
              <Star className="h-3.5 w-3.5 fill-[#c96f53] text-[#c96f53]" />
              {locale === 'mn' ? 'Танд зориулсан сонголт' : 'Curated For You'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
              {locale === 'mn'
                ? 'Онцлох & Санал болгох бүтээгдэхүүн'
                : 'Special Pick & Suggested Items'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#c96f53] hover:text-[#1f2a37]"
          >
            {locale === 'mn' ? 'Бүх каталог →' : 'Explore catalog →'}
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="hs-featured-surface relative flex flex-col overflow-hidden rounded-3xl border border-[#344659] p-6 text-white shadow-xl lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c96f53] px-3 py-1 text-xs font-extrabold text-white">
                <Star className="h-3.5 w-3.5 fill-white" />
                {locale === 'mn' ? 'ОНЦЛОХ СОНГОЛТ' : 'SPECIAL PICK'}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#99d8cc]">
                {locale === 'mn' ? 'Үнэгүй хүргэлттэй' : 'Free UB Delivery'}
              </span>
            </div>

            <div
              onClick={() => setSelectedProduct(specialPick)}
              className="mt-4 aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={specialPick.image}
                alt={specialPick.name[locale]}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>

            <h3 className="mt-4 text-xl font-extrabold leading-snug">
              {specialPick.name[locale]}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#d4dde6]">
              {specialPick.description[locale]}
            </p>

            <ul className="mt-3 space-y-1.5">
              {specialPick.highlights[locale].map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-[#e8eef4]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#99d8cc]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <p className="text-2xl font-extrabold text-white">
                {formatMNT(specialPick.priceMnt)}
              </p>

              <button
                type="button"
                onClick={() => addToCart(specialPick, 1)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f4b39b] px-5 py-2.5 text-xs font-extrabold text-[#1f2a37] shadow-md transition hover:bg-white"
              >
                <ShoppingBag className="h-4 w-4" />
                {locale === 'mn' ? 'Сагслах' : 'Add to Cart'}
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {suggestedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Broadcast Band */}
      <section className="mx-auto max-w-[1560px] px-4 pb-12 pt-4 sm:px-8 lg:px-10">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4a7c73]">
          <Radio className="h-4 w-4 text-[#c96f53]" />
          {locale === 'mn' ? 'Зар & Мэдээлэл' : 'Updates'}
        </div>
        <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
          {locale === 'mn' ? 'HEORSHE Мэдээ & Зөвлөгөө' : 'HEORSHE News & Guides'}
        </h2>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {BRAND.broadcasts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-[#e5dacb] bg-white/95 p-6 shadow-xs transition hover:border-[#c96f53] hover:shadow-md"
            >
              <span className="w-fit rounded-full bg-[#f6ece4] px-3 py-1 text-[11px] font-extrabold text-[#a9563c]">
                {item.tag[locale]}
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#1f2a37]">
                {item.title[locale]}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#425266]">
                {item.summary[locale]}
              </p>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#c96f53] hover:underline"
                >
                  {item.cta[locale]}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#c96f53] hover:underline"
                >
                  {item.cta[locale]}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
