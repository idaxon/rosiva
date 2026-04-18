import React from 'react';
import HomeClient from '@/components/HomeClient';
import { getAllProducts } from '@/lib/shopify';

export default async function HomePage() {
  const products = await getAllProducts();

  return (
    <HomeClient products={products} />
  );
}
