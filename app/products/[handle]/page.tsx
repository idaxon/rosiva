import React from 'react';
import Link from 'next/link';
import ProductDetailClient from '@/components/ProductDetailClient';
import { getProductByHandle, getAllProducts } from '@/lib/shopify';

export default async function ProductDetailPage({ params }: { params: Promise<{ handle: string }> }) {
  const resolvedParams = await params;
  const handle = resolvedParams.handle;
  const product = await getProductByHandle(handle);

  if (!product) {
    return (
      <div style={{ padding: '10rem 0', textAlign: 'center' }}>
        <h1 className="heading-xl">Product not found</h1>
        <p style={{ marginTop: '1rem' }}>
          <Link href="/products" className="btn-text">Back to Shop</Link>
        </p>
      </div>
    );
  }

  // Fetch some related products
  const allProducts = await getAllProducts();
  const relatedProducts = allProducts.filter((p) => p.handle !== handle).slice(0, 3);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
