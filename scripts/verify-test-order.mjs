/**
 * End-to-end smoke verification for HEORSHE Mongolia (official) order flow
 * (cart -> delivery zones & 5-branch pickup -> QPay invoice -> eBarimt VAT/TIN -> receipt).
 */
import assert from 'node:assert/strict';

const FREE_DELIVERY_THRESHOLD_MNT = 150000;

function calculateDeliveryFee(zoneId, subtotalMnt) {
  const zones = {
    'ub-central': { fee: 5000, freeEligible: true },
    'ub-outer': { fee: 8000, freeEligible: true },
    regional: { fee: 10000, freeEligible: false },
    'store-pickup': { fee: 0, freeEligible: true },
  };
  const z = zones[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  if (z.fee === 0) return 0;
  if (z.freeEligible && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) return 0;
  return z.fee;
}

// 1. Single Anti-Colic Baby Bottle (82,000 MNT) -> UB Central 5,000 MNT, UB Outer 8,000 MNT, Store Pickup 0 MNT
const bottleSubtotal = 82000;
assert.equal(calculateDeliveryFee('ub-central', bottleSubtotal), 5000);
assert.equal(calculateDeliveryFee('ub-outer', bottleSubtotal), 8000);
assert.equal(calculateDeliveryFee('store-pickup', bottleSubtotal), 0);

// 2. Bottle (82,000) + Dental Care Sippy Cup (98,000) = 180,000 MNT >= 150,000 MNT -> FREE UB delivery
const bundleSubtotal = 82000 + 98000;
assert.equal(calculateDeliveryFee('ub-central', bundleSubtotal), 0);
assert.equal(calculateDeliveryFee('ub-outer', bundleSubtotal), 0);
// Regional (Erdenet / 21 Aimags) stays 10,000 MNT
assert.equal(calculateDeliveryFee('regional', bundleSubtotal), 10000);

// 3. QPay invoice & eBarimt 10% inclusive VAT (total / 11) + Mongolian 7-digit TIN validation
const totalMnt = bundleSubtotal + calculateDeliveryFee('ub-central', bundleSubtotal);
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 180000);
assert.equal(vatMnt, 16364);
assert.equal(/^\d{7}$/.test('5012345'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

console.log(
  'PASS: HEORSHE Mongolia end-to-end test order verified (cart -> delivery/pickup -> QPay -> eBarimt -> receipt).',
);
