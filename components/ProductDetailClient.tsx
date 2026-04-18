'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ImageGallery from '@/components/ImageGallery';
import WearFiveWays from '@/components/WearFiveWays';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { formatPrice, getColorHex, type Product, type ProductVariant } from '@/lib/shopify';

interface ProductDetailClientProps {
    product: Product;
    relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
    const { addToCart } = useCart();

    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
        product?.variants[0] ?? null
    );
    const [adding, setAdding] = useState(false);

    const colorOptions = product.variants
        .map((v) => v.selectedOptions.find((o) => o.name === 'Color')?.value)
        .filter((v, i, arr) => v && arr.indexOf(v) === i) as string[];

    const sizeOptions = product.variants
        .map((v) => v.selectedOptions.find((o) => o.name === 'Size')?.value)
        .filter((v, i, arr) => v && arr.indexOf(v) === i) as string[];

    const selectedColor = selectedVariant?.selectedOptions.find((o) => o.name === 'Color')?.value;
    const selectedSize = selectedVariant?.selectedOptions.find((o) => o.name === 'Size')?.value;

    const selectVariant = (color: string | undefined, size: string | undefined) => {
        const match = product.variants.find((v) => {
            const vColor = v.selectedOptions.find((o) => o.name === 'Color')?.value;
            const vSize = v.selectedOptions.find((o) => o.name === 'Size')?.value;
            return vColor === (color ?? selectedColor) && vSize === (size ?? selectedSize);
        });
        if (match) setSelectedVariant(match);
    };

    const handleAddToCart = async () => {
        if (!selectedVariant) return;
        setAdding(true);
        await addToCart(product, selectedVariant);
        setAdding(false);
    };

    const price = selectedVariant
        ? formatPrice(selectedVariant.price.amount, selectedVariant.price.currencyCode)
        : formatPrice(product.priceRange.minVariantPrice.amount, product.priceRange.minVariantPrice.currencyCode);

    // Breadcrumb category from material
    const category = product.material ? `${product.material.split(' ').pop()} Scarves` : 'Scarves';

    return (
        <div className="pdp">
            <div className="container">
                <div className="pdp__grid">
                    {/* Left: Image Gallery */}
                    <div className="pdp__gallery">
                        <ImageGallery images={product.images} productTitle={product.title} />
                    </div>

                    {/* Right: Product Info (sticky) */}
                    <div className="pdp__info">
                        {/* Breadcrumb */}
                        <nav className="pdp__breadcrumb">
                            <Link href="/products">Shop</Link>
                            <span className="pdp__breadcrumb-sep">/</span>
                            <span>{category}</span>
                        </nav>

                        <h1 className="pdp__title">{product.title}</h1>
                        <p className="pdp__price">{price}</p>

                        <div className="pdp__description">
                            <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
                        </div>

                        {/* Color Swatches */}
                        {colorOptions.length > 1 && (
                            <div className="pdp__option">
                                <label className="pdp__option-label">
                                    Color — <span>{selectedColor}</span>
                                </label>
                                <div className="pdp__swatches">
                                    {colorOptions.map((color) => (
                                        <button
                                            key={color}
                                            className={`pdp__swatch ${selectedColor === color ? 'pdp__swatch--active' : ''}`}
                                            style={{ backgroundColor: getColorHex(color) }}
                                            onClick={() => selectVariant(color, undefined)}
                                            aria-label={color}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size Toggle */}
                        {sizeOptions.length > 1 && (
                            <div className="pdp__option">
                                <label className="pdp__option-label">Size</label>
                                <div className="pdp__sizes">
                                    {sizeOptions.map((size) => (
                                        <button
                                            key={size}
                                            className={`pdp__size ${selectedSize === size ? 'pdp__size--active' : ''}`}
                                            onClick={() => selectVariant(undefined, size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Add to Bag */}
                        <button
                            className="btn-primary pdp__add-btn"
                            onClick={handleAddToCart}
                            disabled={adding}
                        >
                            {adding ? 'Adding...' : 'Add to Bag'}
                        </button>

                        {/* The Craft */}
                        <div className="pdp__craft">
                            <div className="pdp__craft-item">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                    <path d="M12 2C8 2 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-4-8-8-8z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <div>
                                    <strong>Origin</strong>
                                    <p>Handcrafted in India</p>
                                </div>
                            </div>
                            <div className="pdp__craft-item">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                    <path d="M12 2L9 8.5 2 9.5l5 5-1 7 6-3 6 3-1-7 5-5-7-1z" />
                                </svg>
                                <div>
                                    <strong>Material</strong>
                                    <p>{product.material || 'Natural Fibers'}</p>
                                </div>
                            </div>
                            <div className="pdp__craft-item">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                    <path d="M12 2v6M12 22v-6M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M2 12h6M22 12h-6M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24" />
                                </svg>
                                <div>
                                    <strong>Care</strong>
                                    <p>Dry clean or gentle hand wash</p>
                                </div>
                            </div>
                        </div>

                        {/* Wear Five Ways */}
                        <WearFiveWays compact />

                        {/* You May Also Like */}
                        {relatedProducts && relatedProducts.length > 0 && (
                            <div className="pdp__related">
                                <h3 className="pdp__related-title">You May Also Like</h3>
                                <div className="pdp__related-grid">
                                    {relatedProducts.map((p) => (
                                        <ProductCard key={p.id} product={p} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .pdp {
          padding-top: 100px;
          padding-bottom: 6rem;
        }

        .pdp__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .pdp__info {
          position: sticky;
          top: 100px;
        }

        .pdp__breadcrumb {
          font-family: var(--font-body);
          font-size: 12px;
          letter-spacing: 0.04em;
          color: var(--rose-muted);
          margin-bottom: 1.5rem;
        }

        .pdp__breadcrumb a {
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-thickness: 1px;
          transition: color 0.2s ease;
        }

        .pdp__breadcrumb a:hover {
          color: var(--charcoal);
        }

        .pdp__breadcrumb-sep {
          margin: 0 0.5rem;
          opacity: 0.4;
        }

        .pdp__title {
          font-family: var(--font-heading);
          font-size: clamp(1.75rem, 3vw, 2.5rem);
          font-weight: 400;
          letter-spacing: 0.02em;
          line-height: 1.2;
          margin-bottom: 0.75rem;
        }

        .pdp__price {
          font-family: var(--font-body);
          font-size: 18px;
          font-weight: 400;
          margin-bottom: 1.5rem;
          color: var(--charcoal);
        }

        .pdp__description {
          margin-bottom: 2rem;
        }

        .pdp__description :global(p) {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.8;
          color: var(--charcoal-light);
          margin-bottom: 1rem;
        }
        .pdp__description :global(ul) {
          padding-left: 20px;
          margin-bottom: 1rem;
        }
        .pdp__description :global(li) {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.8;
          color: var(--charcoal-light);
        }

        /* Options */
        .pdp__option {
          margin-bottom: 1.5rem;
        }

        .pdp__option-label {
          display: block;
          font-family: var(--font-body);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--charcoal-light);
          margin-bottom: 0.75rem;
        }

        .pdp__option-label span {
          color: var(--charcoal);
          font-weight: 500;
        }

        .pdp__swatches {
          display: flex;
          gap: 10px;
        }

        .pdp__swatch {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          transition: border-color 0.2s ease;
          outline-offset: 2px;
        }

        .pdp__swatch--active {
          border-color: var(--charcoal);
        }

        .pdp__sizes {
          display: flex;
          gap: 8px;
        }

        .pdp__size {
          padding: 8px 20px;
          font-family: var(--font-body);
          font-size: 13px;
          letter-spacing: 0.04em;
          border: 1px solid var(--raw-linen);
          color: var(--charcoal-light);
          background: transparent;
          transition: all 0.2s ease;
        }

        .pdp__size:hover {
          border-color: var(--charcoal);
          color: var(--charcoal);
        }

        .pdp__size--active {
          background-color: var(--charcoal);
          border-color: var(--charcoal);
          color: var(--ivory);
        }

        /* Add to Bag */
        .pdp__add-btn {
          margin-top: 0.5rem;
          margin-bottom: 2.5rem;
        }

        .pdp__add-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* The Craft */
        .pdp__craft {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem 0;
          border-top: 1px solid var(--linen-light);
          border-bottom: 1px solid var(--linen-light);
          margin-bottom: 2.5rem;
        }

        .pdp__craft-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          flex: 1;
        }

        .pdp__craft-item svg {
          flex-shrink: 0;
          color: var(--dusty-rose);
          margin-top: 2px;
        }

        .pdp__craft-item strong {
          display: block;
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--charcoal);
          margin-bottom: 2px;
        }

        .pdp__craft-item p {
          font-family: var(--font-body);
          font-size: 13px;
          color: var(--charcoal-light);
          line-height: 1.4;
        }

        /* Related */
        .pdp__related {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid var(--linen-light);
        }

        .pdp__related-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 400;
          letter-spacing: 0.03em;
          margin-bottom: 1.5rem;
        }

        .pdp__related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .pdp {
            padding-top: 80px;
          }

          .pdp__grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .pdp__info {
            position: static;
          }

          .pdp__craft {
            flex-direction: column;
            gap: 1rem;
          }

          .pdp__related-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 1rem;
            scrollbar-width: none;
          }

          .pdp__related-grid::-webkit-scrollbar {
            display: none;
          }

          .pdp__related-grid > :global(*) {
            flex: 0 0 70%;
            scroll-snap-align: start;
          }
        }
      `}</style>
        </div>
    );
}
