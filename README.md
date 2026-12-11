# HEORSHE Mongolia (official) — e-Commerce Storefront

Official Next.js storefront for **HEORSHE Mongolia (official)** (Gumi Global LLC — exclusive authorized distributor of the US HEORSHE baby feeding & care brand in Mongolia), ready for **erxes 3.0**, **QPay**, and **eBarimt**.

## Environment Variables

Copy `.env.example` to `.env.local` and configure your erxes 3.0 instance:

- `NEXT_PUBLIC_ERXES_API_URL` — erxes 3.0 API base URL
- `NEXT_PUBLIC_ERXES_POS_TOKEN` — erxes 3.0 POS / storefront token
- `NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID` — QPay payment provider ID configured in erxes
- `NEXT_PUBLIC_ERXES_EBARIMT_ENABLED` — set to `true` to enable eBarimt receipt issuance

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run test:order
```
