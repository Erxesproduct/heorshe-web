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
  ShieldCheck,
  Truck,
  Store,
  QrCode,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, Product, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { formatMNT } from '@/lib/erxes';

const SPOTLIGHT_IDS = ['hs-533521', 'hs-533494', 'hs-533518'];
const SPECIAL_PICK_ID = 'hs-565885';
const SUGGESTED_IDS = ['hs-533492', 'hs-533493', 'hs-533475'];

export default function HomePage() {
  const { locale, addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const dealsScrollRef = useRef<HTMLDivElement | null>(null);

  const spotlightProducts = SPOTLIGHT_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0],
  );
  const heroProduct = spotlightProducts[spotlightIndex];
  const heroDiscount = getDiscountPercent(heroProduct);

  const discountedProducts = PRODUCTS.filter(
    (p) => p.originalPriceMnt && p.originalPriceMnt > p.priceMnt,
  );

  const specialPick =
    PRODUCTS.find((p) => p.id === SPECIAL_PICK_ID) ?? PRODUCTS[0];
  const specialPickDiscount = getDiscountPercent(specialPick);

  const suggestedProducts = SUGGESTED_IDS.map(
    (id) => PRODUCTS.find((p) => p.id === id),
  ).filter((item): item is Product => Boolean(item));

  const showcaseProducts = PRODUCTS.slice(0, 10);

  const scrollDeals = (direction: 'left' | 'right') => {
    const el = dealsScrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Lively Ambient Warm Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-hs-float absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#e88a68]/18 blur-3xl" />
        <div
          className="animate-hs-float absolute -right-24 top-[34%] h-96 w-96 rounded-full bg-[#4fa99a]/18 blur-3xl"
          style={{ animationDelay: '2.4s' }}
        />
        <div
          className="animate-hs-float absolute left-1/3 bottom-10 h-80 w-80 rounded-full bg-[#f0be74]/18 blur-3xl"
          style={{ animationDelay: '4.2s' }}
        />
      </div>

      {/* Organic Wave Hero Spotlight Bento */}
      <section className="mx-auto max-w-[1560px] px-4 pt-6 pb-8 sm:px-8 lg:px-10">
        <div className="hs-hero-surface relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-[#1f2a37]/20">
          <div className="hs-hero-waves pointer-events-none absolute inset-0" />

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
                  className="inline-flex items-center gap-2 rounded-full bg-[#d46b4c] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#d46b4c]/30 transition hover:bg-[#b85639]"
                >
                  {locale === 'mn' ? 'Бүх бүтээгдэхүүн үзэх' : 'Shop All Products'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products?sale=true"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#1f2a37]"
                >
                  {locale === 'mn' ? 'Хямдралтай бараа' : 'Discounted Items'}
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
                  <p className="text-xl font-extrabold text-[#f4b39b]">-17%</p>
                  <p className="text-[11px] text-[#cbd4de]">
                    {locale === 'mn' ? 'Хүртэл хямдрал' : 'Max savings'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xs">
                  <p className="text-xl font-extrabold text-[#99d8cc]">5</p>
                  <p className="text-[11px] text-[#cbd4de]">
                    {locale === 'mn' ? 'УБ & Эрдэнэт салбар' : 'UB & Erdenet stores'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Spotlight Bento */}
            <div className="grid grid-cols-12 gap-3 lg:col-span-6">
              <div className="relative col-span-12 aspect-[4/4.1] overflow-hidden rounded-3xl bg-white shadow-xl sm:col-span-8">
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
                  {heroDiscount && (
                    <span className="rounded-full bg-[#d46b4c] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                      -{heroDiscount}%
                    </span>
                  )}
                </div>

                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#1f2a37]/90 p-3.5 text-white backdrop-blur-md">
                  <p className="line-clamp-1 text-sm font-extrabold">
                    {heroProduct.name[locale]}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-white">
                        {formatMNT(heroProduct.priceMnt)}
                      </span>
                      {heroProduct.originalPriceMnt && (
                        <span className="text-xs text-[#b8c4d0] line-through">
                          {formatMNT(heroProduct.originalPriceMnt)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(heroProduct)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#d46b4c] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#b85639]"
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
                  const disc = getDiscountPercent(item);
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
                          {disc ? ` · -${disc}%` : ''}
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

      {/* Quick Trust Strip */}
      <section className="mx-auto max-w-[1560px] px-4 pb-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: locale === 'mn' ? '100% BPA-Free Силикон' : '100% BPA-Free Silicone',
              sub: locale === 'mn' ? 'FDA & CE олон улсын стандарт' : 'FDA & CE Certified Safe',
            },
            {
              icon: Truck,
              title: locale === 'mn' ? '150,000₮+ Үнэгүй хүргэлт' : 'Free UB Delivery 150k+',
              sub: locale === 'mn' ? 'УБ хотод 24 цагийн дотор' : '24h courier across UB',
            },
            {
              icon: Store,
              title: locale === 'mn' ? '5 албан ёсны салбар' : '5 Official Branches',
              sub: locale === 'mn' ? 'УБ 4 салбар + Эрдэнэт' : '4 UB malls + Erdenet',
            },
            {
              icon: QrCode,
              title: locale === 'mn' ? 'QPay & eBarimt' : 'QPay & eBarimt',
              sub: locale === 'mn' ? 'Бүх банкны апп + НӨАТ баримт' : 'All bank apps + instant VAT',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl border border-[#e6d8c8] bg-white/90 px-4 py-3 shadow-xs backdrop-blur-xs"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fdf1e8] text-[#d46b4c]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#1f2a37]">{item.title}</p>
                  <p className="truncate text-[11px] text-[#5c6b7a]">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto max-w-[1560px] px-4 py-7 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#d46b4c]">
              {locale === 'mn' ? 'Өсөлтийн үе шатаар' : 'Shop by Growth Stage'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
              {locale === 'mn' ? 'Ангилал' : 'Categories'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#d46b4c] hover:text-[#1f2a37]"
          >
            {locale === 'mn'
              ? `Бүх ${PRODUCTS.length} бүтээгдэхүүн →`
              : `All ${PRODUCTS.length} items →`}
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categories.includes(cat.slug)).length;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#e6d8c8] bg-white/95 shadow-xs transition hover:-translate-y-0.5 hover:border-[#d46b4c] hover:shadow-md"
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
                <div className="p-2.5 text-center">
                  <p className="truncate text-xs font-extrabold text-[#1f2a37] group-hover:text-[#d46b4c]">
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

      {/* Discounted Items — Single Row Carousel with Left/Right Arrows */}
      <section className="hs-band-deals border-y border-[#e6d8c8] py-10">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#d46b4c]">
                {locale === 'mn' ? 'Онцгой хямдрал' : 'Special Offers'}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
                {locale === 'mn' ? 'Хямдралтай бүтээгдэхүүн' : 'Discounted Items'}
              </h2>
            </div>
            <Link
              href="/products?sale=true"
              className="text-sm font-bold text-[#1f2a37] hover:text-[#d46b4c]"
            >
              {locale === 'mn' ? 'Бүгдийг үзэх →' : 'View all deals →'}
            </Link>
          </div>

          <div className="relative mt-5">
            <button
              type="button"
              onClick={() => scrollDeals('left')}
              aria-label={locale === 'mn' ? 'Өмнөх хямдрал' : 'Scroll deals left'}
              className="absolute -left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#dfd2c0] bg-white/95 text-[#1f2a37] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#1f2a37] hover:text-white sm:-left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={dealsScrollRef}
              className="hs-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-1 scroll-smooth"
            >
              {discountedProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-[245px] shrink-0 snap-start sm:w-[260px] lg:w-[270px]"
                >
                  <ProductCard product={product} onQuickView={setSelectedProduct} />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollDeals('right')}
              aria-label={locale === 'mn' ? 'Дараагийн хямдрал' : 'Scroll deals right'}
              className="absolute -right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#dfd2c0] bg-white/95 text-[#1f2a37] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#1f2a37] hover:text-white sm:-right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Compact Special Pick & Suggested Items */}
      <section className="mx-auto max-w-[1560px] px-4 py-9 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#3f8479]">
              <Star className="h-3.5 w-3.5 fill-[#d46b4c] text-[#d46b4c]" />
              {locale === 'mn' ? 'Танд зориулсан сонголт' : 'Curated For You'}
            </p>
            <h2 className="mt-0.5 text-xl font-extrabold text-[#1f2a37]">
              {locale === 'mn'
                ? 'Онцлох & Санал болгох бүтээгдэхүүн'
                : 'Special Pick & Suggested Items'}
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold text-[#d46b4c] hover:text-[#1f2a37]"
          >
            {locale === 'mn' ? 'Бүх каталог →' : 'Explore catalog →'}
          </Link>
        </div>

        <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
          {/* Compact Special Pick Card */}
          <div className="hs-featured-surface relative flex flex-col overflow-hidden rounded-2xl border border-[#344659] p-4 text-white shadow-lg lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#d46b4c] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                <Star className="h-3 w-3 fill-white" />
                {locale === 'mn' ? 'ОНЦЛОХ СОНГОЛТ' : 'SPECIAL PICK'}
              </span>
              {specialPickDiscount && (
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#99d8cc]">
                  -{specialPickDiscount}% OFF
                </span>
              )}
            </div>

            <div className="mt-3 flex gap-3.5">
              <div
                onClick={() => setSelectedProduct(specialPick)}
                className="h-28 w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={specialPick.image}
                  alt={specialPick.name[locale]}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-base font-extrabold leading-snug">
                  {specialPick.name[locale]}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#d4dde6]">
                  {specialPick.description[locale]}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#99d8cc]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{specialPick.highlights[locale][0]}</span>
                </div>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <div className="flex items-baseline gap-2">
                <p className="text-lg font-extrabold text-white">
                  {formatMNT(specialPick.priceMnt)}
                </p>
                {specialPick.originalPriceMnt && (
                  <p className="text-xs text-[#a6b6c6] line-through">
                    {formatMNT(specialPick.originalPriceMnt)}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => addToCart(specialPick, 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f4b39b] px-4 py-1.5 text-xs font-extrabold text-[#1f2a37] shadow-xs transition hover:bg-white"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                {locale === 'mn' ? 'Сагслах' : 'Add'}
              </button>
            </div>
          </div>

          {/* 3 Compact Suggested Products */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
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

      {/* Popular Catalog Showcase Grid (2 full rows so there is plenty to explore on Home) */}
      <section className="mx-auto max-w-[1560px] px-4 py-8 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#3f8479]">
              {locale === 'mn' ? 'HEORSHE албан ёсны каталог' : 'HEORSHE Official Catalog'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
              {locale === 'mn' ? 'Эрэлттэй & Шинэ бүтээгдэхүүнүүд' : 'Popular & New Arrivals'}
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1f2a37] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#d46b4c]"
          >
            {locale === 'mn'
              ? `Бүх ${PRODUCTS.length} бүтээгдэхүүн`
              : `View all ${PRODUCTS.length}`}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {showcaseProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Broadcast Band */}
      <section className="mx-auto max-w-[1560px] px-4 pb-12 pt-6 sm:px-8 lg:px-10">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3f8479]">
          <Radio className="h-4 w-4 text-[#d46b4c]" />
          {locale === 'mn' ? 'Зар & Мэдээлэл' : 'Updates'}
        </div>
        <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
          {locale === 'mn' ? 'HEORSHE Мэдээ & Зөвлөгөө' : 'HEORSHE News & Guides'}
        </h2>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {BRAND.broadcasts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-2xl border border-[#e6d8c8] bg-white/95 p-6 shadow-xs transition hover:border-[#d46b4c] hover:shadow-md"
            >
              <span className="w-fit rounded-full bg-[#fdf1e8] px-3 py-1 text-[11px] font-extrabold text-[#b35235]">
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
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#d46b4c] hover:underline"
                >
                  {item.cta[locale]}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#d46b4c] hover:underline"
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
