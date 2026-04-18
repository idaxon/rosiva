import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: 'Rosiva — Scarves & Stoles Crafted with Care',
  description:
    'Discover Rosiva\'s collection of luxury scarves and stoles — silk, wool, linen, hand-block printed, and embroidered. Quiet luxury, crafted with intention.',
  openGraph: {
    title: 'Rosiva — Scarves & Stoles Crafted with Care',
    description:
      'Discover Rosiva\'s collection of luxury scarves and stoles — silk, wool, linen, hand-block printed, and embroidered.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
