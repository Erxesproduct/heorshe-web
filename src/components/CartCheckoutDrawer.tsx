'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Truck,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { formatMNT } from '@/lib/erxes';
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  OrderStatusKey,
  calculateDeliveryFee,
} from '@/data/delivery';
import {
  EBarimtReceipt,
  EBarimtSelection,
  buildEBarimtReceipt,
  isValidMongolianTin,
} from '@/lib/ebarimt';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { QPayPanel } from '@/components/QPayPanel';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';

type CheckoutStep = 'cart' | 'details' | 'payment' | 'receipt';

interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  zoneId: string;
  address: string;
  qpayInvoiceId: string;
  receipt: EBarimtReceipt;
  status: OrderStatusKey;
}

const STEP_ORDER: CheckoutStep[] = ['cart', 'details', 'payment', 'receipt'];

export function CartCheckoutDrawer() {
  const {
    locale,
    cart,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotalMnt,
    isCartOpen,
    closeCart,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneId, setZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [pickupBranchCode, setPickupBranchCode] = useState<string>(BRAND.stores[0].code);
  const [address, setAddress] = useState('');
  const [ebarimt, setEBarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [draftOrderNumber, setDraftOrderNumber] = useState<string>('HS-20261211-1001');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  if (!isCartOpen) return null;

  const deliveryFee = calculateDeliveryFee(zoneId, cartSubtotalMnt);
  const grandTotal = cartSubtotalMnt + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - cartSubtotalMnt);
  const freeProgressPct = Math.min(
    100,
    Math.round((cartSubtotalMnt / FREE_DELIVERY_THRESHOLD_MNT) * 100),
  );
  const isPickup = zoneId === 'store-pickup';
  const activeStepIdx = STEP_ORDER.indexOf(step);

  const selectedBranch =
    BRAND.stores.find((s) => s.code === pickupBranchCode) ?? BRAND.stores[0];

  const canProceedToPayment =
    customerName.trim().length >= 2 &&
    phone.trim().length >= 8 &&
    (isPickup || address.trim().length >= 5) &&
    (ebarimt.type === 'individual' || isValidMongolianTin(ebarimt.orgTin));

  const startPaymentStep = () => {
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    setDraftOrderNumber(`HS-20261211-${suffix}`);
    setStep('payment');
  };

  const handleConfirmQPay = (invoiceId: string) => {
    const receipt = buildEBarimtReceipt({
      orderNumber: draftOrderNumber,
      selection: ebarimt,
      subtotalMnt: cartSubtotalMnt,
      deliveryFeeMnt: deliveryFee,
    });
    setCompletedOrder({
      orderNumber: draftOrderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      zoneId,
      address: isPickup ? selectedBranch.name[locale] : address.trim(),
      qpayInvoiceId: invoiceId,
      receipt,
      status: 'paid',
    });
    clearCart();
    setStep('receipt');
  };

  const handleClose = () => {
    if (step === 'receipt') {
      setStep('cart');
      setCompletedOrder(null);
    }
    closeCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141c24]/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2d3b4d] bg-[#1f2a37] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#f4b39b]" />
            <div>
              <h2 className="text-base font-extrabold">
                {step === 'cart' &&
                  (locale === 'mn' ? `Миний сагс (${cartCount})` : `Your Basket (${cartCount})`)}
                {step === 'details' &&
                  (locale === 'mn' ? 'Хүргэлт & eBarimt' : 'Delivery & eBarimt')}
                {step === 'payment' &&
                  (locale === 'mn' ? 'QPay төлбөр' : 'QPay Checkout')}
                {step === 'receipt' &&
                  (locale === 'mn' ? 'Захиалга баталгаажлаа' : 'Order Confirmed')}
              </h2>
              <p className="text-[11px] text-[#cbd4de]">HEORSHE Mongolia · QPay &amp; eBarimt</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-full p-2 text-[#cbd4de] hover:bg-white/10 hover:text-white"
            aria-label="Close basket"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-4 gap-1 border-b border-[#ede3d6] bg-[#faf7f2] px-5 py-2.5 text-[11px] font-bold">
          {[
            { key: 'cart', mn: '1. Сагс', en: '1. Cart' },
            { key: 'details', mn: '2. Хүргэлт', en: '2. Details' },
            { key: 'payment', mn: '3. QPay', en: '3. QPay' },
            { key: 'receipt', mn: '4. Баримт', en: '4. Receipt' },
          ].map((s, idx) => (
            <div
              key={s.key}
              className={`rounded-lg px-2 py-1 text-center ${
                idx === activeStepIdx
                  ? 'bg-[#c96f53] text-white'
                  : idx < activeStepIdx
                    ? 'bg-[#e6f4f1] text-[#2f5e56]'
                    : 'text-[#6d7b8c]'
              }`}
            >
              {locale === 'mn' ? s.mn : s.en}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'cart' && (
            <div className="space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f6ece4] text-[#c96f53]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-extrabold text-[#1f2a37]">
                    {locale === 'mn' ? 'Таны сагс хоосон байна' : 'Your basket is empty'}
                  </p>
                  <p className="mt-1 text-xs text-[#5c6b7a]">
                    {locale === 'mn'
                      ? 'HEORSHE брэндийн хүүхдийн угж, соосог болон хооллолтын иж бүрдлүүдээс сонгоорой.'
                      : 'Explore our BPA-free silicone bottles, sippy cups, and feeding sets.'}
                  </p>
                  <Link
                    href="/products"
                    onClick={handleClose}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#c96f53] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#a9563c]"
                  >
                    {locale === 'mn' ? 'Бүтээгдэхүүн үзэх' : 'Browse Products'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Free delivery progress */}
                  <div className="rounded-2xl border border-[#e5dacb] bg-[#faf7f2] p-3.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[#1f2a37]">
                      <span className="inline-flex items-center gap-1.5">
                        <Truck className="h-4 w-4 text-[#c96f53]" />
                        {remainingForFree === 0
                          ? locale === 'mn'
                            ? 'УБ хот дотор ҮНЭГҮЙ хүргэлттэй!'
                            : 'Unlocked FREE Ulaanbaatar delivery!'
                          : locale === 'mn'
                            ? `Үнэгүй хүргэлтэд ${formatMNT(remainingForFree)} дутуу`
                            : `Add ${formatMNT(remainingForFree)} for FREE UB delivery`}
                      </span>
                      <span className="text-[#c96f53]">{freeProgressPct}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e8ddd0]">
                      <div
                        className="h-full rounded-full bg-[#c96f53] transition-all"
                        style={{ width: `${freeProgressPct}%` }}
                      />
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {cart.map(({ product, quantity }) => (
                      <li
                        key={product.id}
                        className="flex gap-3 rounded-2xl border border-[#e5dacb] bg-white p-3"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f5efe7]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name[locale]}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold leading-snug text-[#1f2a37]">
                              {product.name[locale]}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="cursor-pointer text-[#7b8794] hover:text-red-600"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-0.5 text-xs font-bold text-[#c96f53]">
                            {formatMNT(product.priceMnt)}
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-lg border border-[#dfd2c0] bg-[#faf7f2]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                                className="cursor-pointer px-2 py-1 text-[#1f2a37] hover:bg-[#efe6da]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-bold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                className="cursor-pointer px-2 py-1 text-[#1f2a37] hover:bg-[#efe6da]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-extrabold text-[#1f2a37]">
                              {formatMNT(product.priceMnt * quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {step === 'details' && (
            <div className="space-y-4">
              <div className="space-y-3 rounded-2xl border border-[#e5dacb] bg-[#faf7f2] p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1f2a37]">
                  {locale === 'mn' ? 'Захиалагчийн мэдээлэл' : 'Customer Details'}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#425266]">
                      {locale === 'mn' ? 'Нэр *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={locale === 'mn' ? 'А. Анужин' : 'Anujin A.'}
                      className="w-full rounded-xl border border-[#dfd2c0] bg-white px-3 py-2 text-sm text-[#1f2a37] outline-none focus:border-[#c96f53]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#425266]">
                      {locale === 'mn' ? 'Утасны дугаар *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="91788990"
                      className="w-full rounded-xl border border-[#dfd2c0] bg-white px-3 py-2 text-sm text-[#1f2a37] outline-none focus:border-[#c96f53]"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery zone */}
              <div className="space-y-2.5 rounded-2xl border border-[#e5dacb] bg-[#faf7f2] p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1f2a37]">
                  {locale === 'mn' ? 'Хүргэлтийн бүс / Салбар' : 'Delivery Zone / Store Pickup'}
                </div>
                <div className="space-y-2">
                  {DELIVERY_ZONES.map((z) => {
                    const fee = calculateDeliveryFee(z.id, cartSubtotalMnt);
                    const active = zoneId === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setZoneId(z.id)}
                        className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-[#c96f53] bg-[#fdf1e8]'
                            : 'border-[#dfd2c0] bg-white hover:bg-[#f6efe6]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#1f2a37]">
                            {z.name[locale]}
                          </span>
                          <span className="text-xs font-extrabold text-[#c96f53]">
                            {fee === 0
                              ? locale === 'mn'
                                ? 'ҮНЭГҮЙ'
                                : 'FREE'
                              : formatMNT(fee)}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#425266]">
                          {z.districts[locale]}
                        </div>
                        <div className="mt-0.5 text-[10px] font-semibold text-[#4a7c73]">
                          {z.eta[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isPickup ? (
                  <div className="pt-2">
                    <label className="mb-1 block text-[11px] font-bold text-[#425266]">
                      {locale === 'mn' ? 'Авах салбараа сонгох *' : 'Select Pickup Branch *'}
                    </label>
                    <select
                      value={pickupBranchCode}
                      onChange={(e) => setPickupBranchCode(e.target.value)}
                      className="w-full rounded-xl border border-[#dfd2c0] bg-white px-3 py-2 text-sm text-[#1f2a37] outline-none focus:border-[#c96f53]"
                    >
                      {BRAND.stores.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.name[locale]} ({s.phone})
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="pt-2">
                    <label className="mb-1 block text-[11px] font-bold text-[#425266]">
                      {locale === 'mn' ? 'Дэлгэрэнгүй хаяг *' : 'Delivery Address *'}
                    </label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        locale === 'mn'
                          ? 'Дүүрэг, хороо, байр, орц, давхар, тоот...'
                          : 'District, khoroo, building, entrance, apartment...'
                      }
                      className="w-full rounded-xl border border-[#dfd2c0] bg-white px-3 py-2 text-sm text-[#1f2a37] outline-none focus:border-[#c96f53]"
                    />
                  </div>
                )}
              </div>

              <EBarimtSelector locale={locale} value={ebarimt} onChange={setEBarimt} />
            </div>
          )}

          {step === 'payment' && (
            <QPayPanel
              locale={locale}
              orderNumber={draftOrderNumber}
              amountMnt={grandTotal}
              onPaymentConfirmed={handleConfirmQPay}
            />
          )}

          {step === 'receipt' && completedOrder && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#c8e4de] bg-[#eef8f5] p-4 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#4a7c73]" />
                <h3 className="mt-2 text-lg font-extrabold text-[#1f2a37]">
                  {locale === 'mn' ? 'Захиалга амжилттай баталгаажлаа!' : 'Order Confirmed!'}
                </h3>
                <p className="mt-1 text-xs text-[#425266]">
                  {completedOrder.customerName} · {completedOrder.phone} ·{' '}
                  {completedOrder.address}
                </p>
              </div>

              <EBarimtReceiptCard
                locale={locale}
                orderNumber={completedOrder.orderNumber}
                receipt={completedOrder.receipt}
              />

              <OrderStatusTracker
                locale={locale}
                currentStatus={completedOrder.status}
                onAdvanceStatus={(next) =>
                  setCompletedOrder((prev) => (prev ? { ...prev, status: next } : prev))
                }
              />

              <div className="flex items-start gap-2 rounded-xl bg-[#faf7f2] p-3 text-xs text-[#425266]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4a7c73]" />
                <span>{BRAND.safetyNote[locale]}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {step === 'cart' && cart.length > 0 && (
          <div className="border-t border-[#e5dacb] bg-[#faf7f2] p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#425266]">
                {locale === 'mn' ? 'Нийт дүн' : 'Subtotal'}
              </span>
              <span className="text-xl font-extrabold text-[#1f2a37]">
                {formatMNT(cartSubtotalMnt)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep('details')}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#c96f53] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#a9563c]"
            >
              {locale === 'mn' ? 'Хүргэлт & eBarimt сонгох' : 'Continue to Delivery & eBarimt'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {step === 'details' && (
          <div className="border-t border-[#e5dacb] bg-[#faf7f2] p-5">
            <div className="mb-3 space-y-1 text-xs text-[#425266]">
              <div className="flex justify-between">
                <span>{locale === 'mn' ? 'Барааны дүн' : 'Subtotal'}</span>
                <span className="font-bold text-[#1f2a37]">{formatMNT(cartSubtotalMnt)}</span>
              </div>
              <div className="flex justify-between">
                <span>{locale === 'mn' ? 'Хүргэлт' : 'Delivery'}</span>
                <span className="font-bold text-[#4a7c73]">
                  {deliveryFee === 0
                    ? locale === 'mn'
                      ? 'ҮНЭГҮЙ'
                      : 'FREE'
                    : formatMNT(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-extrabold text-[#1f2a37]">
                <span>{locale === 'mn' ? 'Нийт төлөх' : 'Total'}</span>
                <span>{formatMNT(grandTotal)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#dfd2c0] bg-white px-4 py-3 text-xs font-bold text-[#1f2a37] hover:bg-[#f1e9df]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {locale === 'mn' ? 'Буцах' : 'Back'}
              </button>
              <button
                type="button"
                disabled={!canProceedToPayment}
                onClick={startPaymentStep}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#c96f53] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#a9563c] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {locale === 'mn' ? 'QPay төлбөр рүү шилжих' : 'Proceed to QPay'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="border-t border-[#e5dacb] bg-[#faf7f2] p-4">
            <button
              type="button"
              onClick={() => setStep('details')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#425266] hover:text-[#1f2a37]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {locale === 'mn' ? 'Хүргэлт / eBarimt засах' : 'Edit Delivery & eBarimt'}
            </button>
          </div>
        )}

        {step === 'receipt' && (
          <div className="border-t border-[#e5dacb] bg-[#faf7f2] p-5">
            <button
              type="button"
              onClick={handleClose}
              className="w-full cursor-pointer rounded-xl bg-[#1f2a37] py-3 text-sm font-bold text-white hover:bg-[#2c3b4d]"
            >
              {locale === 'mn' ? 'Дэлгүүр рүү буцах' : 'Continue Shopping'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
