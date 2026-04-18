import React from 'react';
import ProductsClient from '@/components/ProductsClient';
import { getAllProducts } from '@/lib/shopify';

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <ProductsClient products={products} />
  );
}
