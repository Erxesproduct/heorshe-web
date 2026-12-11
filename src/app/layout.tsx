import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HEORSHE Mongolia (official) — АНУ-ын хүүхдийн угж, хооллолтын хэрэгсэл',
  description:
    'АНУ-ын HEORSHE брэндийг Монголд цор ганц албан ёсны эрхтэйгээр худалдаалж байна. 100% BPA-free силикон угж, соосог, бор хоолны аяга таваг, шүдлэгч.',
  icons: {
    icon: 'https://cdn.zochil.shop/a368f347-9cef-484b-bccd-bece698c0a3d_t500.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <StoreProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
