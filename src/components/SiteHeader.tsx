'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Globe, Home } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { formatMNT } from '@/lib/erxes';
import { useStore } from '@/context/StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, cartCount, cartSubtotalMnt, openCart } = useStore();

  const navItems = [
    { href: '/', label: locale === 'mn' ? 'Нүүр' : 'Home', isHome: true },
    { href: '/products', label: locale === 'mn' ? 'Бүтээгдэхүүн' : 'Products' },
    {
      href: '/products?category=newborn',
      label: locale === 'mn' ? 'Нярай үе' : 'Newborn',
    },
    {
      href: '/products?category=first-solids',
      label: locale === 'mn' ? 'Бор хоол' : 'First Solids',
    },
    {
      href: '/products?category=self-feeding',
      label: locale === 'mn' ? 'Өөрөө хооллох' : 'Self-Feeding',
    },
    {
      href: '/products?category=teething',
      label: locale === 'mn' ? 'Шүдлэгч' : 'Teething',
    },
    {
      href: '/products?sale=true',
      label: locale === 'mn' ? 'Хямдрал' : 'Deals',
    },
    { href: '/about', label: locale === 'mn' ? 'Бидний тухай' : 'About Us' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5dacb] bg-[#faf7f2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.fullName}
            className="h-10 w-10 rounded-xl border border-[#e5dacb] bg-white object-contain p-0.5"
          />
          <div>
            <span className="block text-lg font-extrabold leading-none tracking-tight text-[#1f2a37]">
              {BRAND.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#c96f53]">
              Mongolia Official
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : item.href === '/products'
                  ? pathname === '/products'
                  : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#1f2a37] text-white'
                    : 'text-[#1f2a37] hover:bg-[#efe6da]'
                }`}
              >
                {item.isHome && <Home className="h-3.5 w-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#dfd2c0] bg-white px-3 py-2 text-xs font-bold text-[#1f2a37] transition hover:bg-[#f1e9df]"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#c96f53]" />
            {locale === 'mn' ? 'EN' : 'MN'}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#c96f53] px-4 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-[#a9563c]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {cartCount > 0 ? formatMNT(cartSubtotalMnt) : locale === 'mn' ? 'Сагс' : 'Cart'}
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-[#1f2a37]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile shortcut strip */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-[#ede3d6] px-4 py-2 lg:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#1f2a37] ring-1 ring-[#e5dacb]"
          >
            {item.isHome && <Home className="h-3 w-3" />}
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
