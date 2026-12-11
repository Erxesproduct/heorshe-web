'use client';

import { MapPin, Phone, Clock, ShieldCheck, ExternalLink, Mail } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { useStore } from '@/context/StoreContext';

export default function AboutPage() {
  const { locale } = useStore();

  return (
    <div className="mx-auto max-w-[1560px] space-y-12 px-4 py-10 sm:px-8 lg:px-10">
      {/* Brand intro */}
      <section className="hs-hero-surface relative overflow-hidden rounded-[2rem] p-8 text-white shadow-xl sm:p-12">
        <div className="hs-hero-waves pointer-events-none absolute inset-0" />
        <div className="relative max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#f3c2b0]">
            <ShieldCheck className="h-4 w-4" />
            {locale === 'mn'
              ? 'Монгол дахь цор ганц албан ёсны эрхтэй дистрибьютор'
              : 'Sole Authorized Distributor in Mongolia'}
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {BRAND.fullName}
          </h1>
          <p className="text-sm leading-relaxed text-[#d7dfe8] sm:text-base">
            {BRAND.description[locale]}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {BRAND.social.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs font-bold text-white transition hover:bg-[#c96f53]"
              >
                {s.label} ({s.handle})
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Store Branches */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#c96f53]">
            {locale === 'mn' ? 'Биет салбарууд' : 'Retail Locations'}
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#1f2a37]">
            {locale === 'mn'
              ? 'Улаанбаатар болон Эрдэнэт хотын 5 салбар'
              : '5 Official Stores in Ulaanbaatar & Erdenet'}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BRAND.stores.map((store) => (
            <div
              key={store.code}
              className="flex flex-col rounded-2xl border border-[#e5dacb] bg-white p-6 shadow-xs transition hover:border-[#c96f53] hover:shadow-md"
            >
              <span className="w-fit rounded-full bg-[#f6ece4] px-3 py-1 text-[11px] font-extrabold text-[#a9563c]">
                {store.code}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-[#1f2a37]">
                {store.name[locale]}
              </h3>
              <div className="mt-3 space-y-2 text-xs text-[#425266]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c96f53]" />
                  <span>{store.address[locale]}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#4a7c73]" />
                  <span>{store.hours}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#4a7c73]" />
                  <a
                    href={`tel:${store.phone.replace(/-/g, '')}`}
                    className="font-bold text-[#1f2a37] hover:text-[#c96f53]"
                  >
                    {store.phone}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Summary */}
      <section className="rounded-3xl border border-[#e5dacb] bg-white p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a7c73]">
              {locale === 'mn' ? 'Борлуулалтын утас' : 'Sales Hotline'}
            </div>
            <p className="mt-1 text-xl font-extrabold text-[#1f2a37]">{BRAND.phone}</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a7c73]">
              {locale === 'mn' ? 'Хамтран ажиллах' : 'Partnerships'}
            </div>
            <p className="mt-1 text-xl font-extrabold text-[#1f2a37]">{BRAND.partnerPhone}</p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a7c73]">
              {locale === 'mn' ? 'Имэйл хаяг' : 'Email'}
            </div>
            <p className="mt-1 flex items-center gap-2 text-base font-extrabold text-[#1f2a37]">
              <Mail className="h-4 w-4 text-[#c96f53]" />
              {BRAND.email}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
