'use client';

import React from 'react';
import Link from 'next/link';
import { Product, formatPrice } from '@/lib/shopify';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const price = formatPrice(
    product.priceRange.minVariantPrice.amount,
    product.priceRange.minVariantPrice.currencyCode
  );

  const mainImage = product.images[0];
  const hoverImage = product.images[1];

  return (
    <Link href={`/products/${product.handle}`} className="product-card">
      <div className="product-card__image-wrap">
        {mainImage && (
          <img
            src={mainImage.url}
            alt={mainImage.altText || product.title}
            className="product-card__image product-card__image--main"
            loading={priority ? 'eager' : 'lazy'}
          />
        )}
        {hoverImage && (
          <img
            src={hoverImage.url}
            alt={`${product.title} styled`}
            className="product-card__image product-card__image--hover"
            loading="lazy"
          />
        )}
        <div className="product-card__overlay">
          <span className="product-card__overlay-text">View Product</span>
        </div>
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
      </div>
      <div className="product-card__info">
        <h3 className="product-card__title">{product.title}</h3>
        {product.material && (
          <span className="product-card__material">{product.material}</span>
        )}
        <span className="product-card__price">{price}</span>
      </div>

      <style jsx>{`
        .product-card {
          display: block;
          text-decoration: none;
          color: inherit;
        }

        .product-card__image-wrap {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          background-color: var(--linen-light);
        }

        .product-card__image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .product-card__image--hover {
          opacity: 0;
        }

        .product-card:hover .product-card__image--main {
          transform: scale(1.05);
        }

        .product-card:hover .product-card__image--hover {
          opacity: 1;
          transform: scale(1.05);
        }

        .product-card__overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: rgba(28, 28, 26, 0.12);
          opacity: 0;
          transition: opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .product-card:hover .product-card__overlay {
          opacity: 1;
        }

        .product-card__overlay-text {
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ivory);
        }

        .product-card__badge {
          position: absolute;
          top: 14px;
          left: 14px;
          font-family: var(--font-body);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--charcoal);
          z-index: 2;
        }

        .product-card__info {
          padding-top: 14px;
        }

        .product-card__title {
          font-family: var(--font-heading);
          font-size: 18px;
          font-weight: 400;
          letter-spacing: 0.02em;
          margin-bottom: 4px;
          line-height: 1.3;
        }

        .product-card__material {
          display: block;
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--rose-muted);
          margin-bottom: 6px;
        }

        .product-card__price {
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 400;
          color: var(--charcoal);
        }
      `}</style>
    </Link>
  );
}
