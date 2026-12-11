'use client';

import { Receipt, Ticket, Building2, CheckCircle2 } from 'lucide-react';
import { Locale, BRAND } from '@/data/brand';
import { EBarimtReceipt } from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';

interface EBarimtReceiptCardProps {
  locale: Locale;
  orderNumber: string;
  receipt: EBarimtReceipt;
}

export function EBarimtReceiptCard({
  locale,
  orderNumber,
  receipt,
}: EBarimtReceiptCardProps) {
  return (
    <div className="rounded-2xl border border-[#dfd2c0] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#e5dacb] pb-3">
        <div className="flex items-center gap-2">
          <Receipt className="h-4 w-4 text-[#c96f53]" />
          <div>
            <div className="text-xs font-extrabold text-[#1f2a37]">
              eBarimt · {BRAND.name}
            </div>
            <div className="text-[11px] text-[#5c6b7a]">{orderNumber}</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f4f1] px-2.5 py-0.5 text-[11px] font-bold text-[#2f5e56]">
          <CheckCircle2 className="h-3 w-3" />
          {receipt.mode === 'live' ? 'PosAPI 3.0' : 'Sandbox'}
        </span>
      </div>

      <div className="mt-3 space-y-2 text-xs text-[#2b3a4a]">
        <div className="flex justify-between">
          <span className="text-[#5c6b7a]">ДДТД (DDTD):</span>
          <span className="font-mono font-bold text-[#1f2a37]">{receipt.ddtd}</span>
        </div>

        {receipt.recipientType === 'individual' && receipt.lottery && (
          <div className="flex items-center justify-between rounded-xl bg-[#fdf1e8] px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#a9563c]">
              <Ticket className="h-3.5 w-3.5" />
              {locale === 'mn' ? 'Сугалааны дугаар:' : 'Lottery Number:'}
            </span>
            <span className="font-mono text-sm font-extrabold text-[#1f2a37]">
              {receipt.lottery}
            </span>
          </div>
        )}

        {receipt.recipientType === 'organization' && (
          <div className="flex items-center justify-between rounded-xl bg-[#faf7f2] px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#1f2a37]">
              <Building2 className="h-3.5 w-3.5 text-[#c96f53]" />
              {receipt.orgName}
            </span>
            <span className="font-mono font-bold">ТИН: {receipt.orgTin}</span>
          </div>
        )}

        <div className="space-y-1 border-t border-dashed border-[#e5dacb] pt-2.5">
          <div className="flex justify-between">
            <span>{locale === 'mn' ? 'Бүтээгдэхүүний дүн' : 'Subtotal'}</span>
            <span className="font-semibold">{formatMNT(receipt.subtotalMnt)}</span>
          </div>
          <div className="flex justify-between">
            <span>{locale === 'mn' ? 'Хүргэлтийн төлбөр' : 'Delivery Fee'}</span>
            <span className="font-semibold">
              {receipt.deliveryFeeMnt === 0
                ? locale === 'mn'
                  ? 'Үнэгүй'
                  : 'Free'
                : formatMNT(receipt.deliveryFeeMnt)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>{locale === 'mn' ? 'НӨАТ (10% багтсан)' : 'VAT (10% included)'}</span>
            <span className="font-semibold">{formatMNT(receipt.vatMnt)}</span>
          </div>
          <div className="flex justify-between pt-1 text-sm font-extrabold text-[#1f2a37]">
            <span>{locale === 'mn' ? 'Нийт төлсөн' : 'Total Paid'}</span>
            <span>{formatMNT(receipt.totalMnt)}</span>
          </div>
        </div>

        <div className="pt-1 text-right text-[10px] text-[#6d7b8c]">
          {receipt.issuedAt}
        </div>
      </div>
    </div>
  );
}
