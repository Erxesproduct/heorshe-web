'use client';

import { CheckCircle2, Circle } from 'lucide-react';
import { Locale } from '@/data/brand';
import { ORDER_STATUSES, OrderStatusKey } from '@/data/delivery';

interface OrderStatusTrackerProps {
  locale: Locale;
  currentStatus: OrderStatusKey;
  onAdvanceStatus?: (next: OrderStatusKey) => void;
}

export function OrderStatusTracker({
  locale,
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const currentIndex = ORDER_STATUSES.findIndex((s) => s.key === currentStatus);
  const nextStatus =
    currentIndex >= 0 && currentIndex < ORDER_STATUSES.length - 1
      ? ORDER_STATUSES[currentIndex + 1]
      : null;

  return (
    <div className="rounded-2xl border border-[#e5dacb] bg-[#faf7f2] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#1f2a37]">
          {locale === 'mn' ? 'Захиалгын төлөв' : 'Order Status'}
        </span>
        {nextStatus && onAdvanceStatus && (
          <button
            type="button"
            onClick={() => onAdvanceStatus(nextStatus.key)}
            className="cursor-pointer rounded-full bg-[#e6f4f1] px-2.5 py-1 text-[11px] font-bold text-[#2f5e56] hover:bg-[#d1eae4]"
          >
            {locale === 'mn'
              ? `Дараагийн шат: ${nextStatus.label.mn} →`
              : `Simulate: ${nextStatus.label.en} →`}
          </button>
        )}
      </div>

      <ol className="mt-3 space-y-2.5">
        {ORDER_STATUSES.map((st, idx) => {
          const done = idx <= currentIndex;
          return (
            <li key={st.key} className="flex items-start gap-2.5">
              {done ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4a7c73]" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#c9beb0]" />
              )}
              <div>
                <div
                  className={`text-xs font-bold ${
                    done ? 'text-[#1f2a37]' : 'text-[#7b8794]'
                  }`}
                >
                  {st.label[locale]}
                </div>
                <div className="text-[11px] text-[#5c6b7a]">{st.description[locale]}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
