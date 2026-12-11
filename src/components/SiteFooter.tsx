'use client';

import Link from 'next/link';
import { MapPin, Phone, ExternalLink, Mail } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export function SiteFooter() {
  const { locale } = useStore();

  return (
    <footer className="mt-16 border-t border-[#2d3b4d] bg-[#1f2a37] text-[#e5ddd3]">
      <div className="mx-auto grid max-w-[1560px] gap-8 px-4 py-12 sm:px-8 lg:grid-cols-4 lg:px-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.fullName}
              className="h-10 w-10 rounded-xl bg-white object-contain p-0.5"
            />
            <div>
              <div className="text-base font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-[#e6a48e]">Mongolia (official)</div>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#c6ccd4]">
            {BRAND.tagline[locale]}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#f0b49e]">
            {locale === 'mn' ? 'Дэлгүүр' : 'Shop'}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                {locale === 'mn' ? 'Нүүр' : 'Home'}
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-white">
                {locale === 'mn' ? 'Бүх бүтээгдэхүүн' : 'All Products'}
              </Link>
            </li>
            <li>
              <Link href="/products?category=newborn" className="hover:text-white">
                {locale === 'mn' ? 'Нярай үе (Угж, соосог)' : 'Newborn Essentials'}
              </Link>
            </li>
            <li>
              <Link href="/products?sale=true" className="hover:text-white">
                {locale === 'mn' ? 'Хямдралтай бараа' : 'Discounted Items'}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                {locale === 'mn' ? 'Бидний тухай' : 'About Us'}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#f0b49e]">
            {locale === 'mn' ? 'Холбоо барих' : 'Contact'}
          </h3>
          <div className="mt-3 space-y-2.5 text-sm text-[#d2d7de]">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e6a48e]" />
              <span>{BRAND.stores[0].address[locale]}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#e6a48e]" />
              <a href={`tel:${BRAND.phone.replace(/-/g, '')}`} className="hover:text-white">
                {locale === 'mn' ? 'Борлуулалт: ' : 'Sales: '}
                {BRAND.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#e6a48e]" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#f0b49e]">
            {locale === 'mn' ? 'Албан ёсны сувгууд' : 'Official Channels'}
          </h3>
          <div className="mt-3 space-y-2">
            {BRAND.social.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#344558] bg-[#263445] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#e6a48e]"
              >
                <span>
                  {s.label} · {s.handle}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#f0b49e]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#2d3b4d]">
        <div className="mx-auto flex max-w-[1560px] items-center justify-between px-4 py-4 text-xs text-[#9ca7b5] sm:px-8 lg:px-10">
          <span>© 2026 {BRAND.fullName}</span>
          <span>QPay · eBarimt · erxes 3.0</span>
        </div>
      </div>
    </footer>
  );
}
