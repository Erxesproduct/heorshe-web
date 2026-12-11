'use client';

import { Receipt, User, Building2 } from 'lucide-react';
import { Locale } from '@/data/brand';
import { EBarimtSelection, isValidMongolianTin } from '@/lib/ebarimt';

interface EBarimtSelectorProps {
  locale: Locale;
  value: EBarimtSelection;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({ locale, value, onChange }: EBarimtSelectorProps) {
  const tinValid =
    value.type === 'individual' ||
    value.orgTin.length === 0 ||
    isValidMongolianTin(value.orgTin);

  return (
    <div className="space-y-3 rounded-2xl border border-[#e5dacb] bg-[#faf7f2] p-4">
      <div className="flex items-center gap-2">
        <Receipt className="h-4 w-4 text-[#c96f53]" />
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#1f2a37]">
          {locale === 'mn' ? 'eBarimt (НӨАТ-ын баримт)' : 'eBarimt Tax Receipt'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
            value.type === 'individual'
              ? 'border-[#1f2a37] bg-[#1f2a37] text-white'
              : 'border-[#dfd2c0] bg-white text-[#425266] hover:bg-[#f1e9df]'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Хувь хүн' : 'Individual'}
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
            value.type === 'organization'
              ? 'border-[#1f2a37] bg-[#1f2a37] text-white'
              : 'border-[#dfd2c0] bg-white text-[#425266] hover:bg-[#f1e9df]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          {locale === 'mn' ? 'Байгууллага' : 'Organization'}
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="space-y-2.5 pt-1">
          <div>
            <label className="mb-1 block text-[11px] font-bold text-[#425266]">
              {locale === 'mn' ? 'Байгууллагын регистр (7 орон)' : 'Company TIN (7 digits)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({
                  ...value,
                  orgTin: e.target.value.replace(/\D/g, '').slice(0, 7),
                })
              }
              placeholder="5012345"
              className={`w-full rounded-xl border bg-white px-3 py-2 text-sm text-[#1f2a37] outline-none ${
                tinValid
                  ? 'border-[#dfd2c0] focus:border-[#c96f53]'
                  : 'border-red-400 focus:border-red-500'
              }`}
            />
            {!tinValid && (
              <p className="mt-1 text-[11px] font-medium text-red-600">
                {locale === 'mn'
                  ? 'Байгууллагын регистр яг 7 оронтой тоо байна.'
                  : 'Mongolian organization TIN must be exactly 7 digits.'}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-[#425266]">
              {locale === 'mn' ? 'Байгууллагын нэр (заавал биш)' : 'Organization Name (optional)'}
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder={locale === 'mn' ? 'Жишээ: Гуми Глобал ХХК' : 'e.g. Gumi Global LLC'}
              className="w-full rounded-xl border border-[#dfd2c0] bg-white px-3 py-2 text-sm text-[#1f2a37] outline-none focus:border-[#c96f53]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
