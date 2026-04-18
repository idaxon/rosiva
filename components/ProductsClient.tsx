'use client';

import React, { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/lib/shopify';

const MATERIALS = ['All', 'Silk', 'Wool', 'Linen', 'Cotton', 'Pashmina', 'Net'];
const OCCASIONS = ['All', 'Evening', 'Summer', 'Daily', 'Gift'];
const COLORS = ['All', 'Terracotta', 'Ivory', 'Charcoal', 'Rose', 'Indigo'];

const ITEMS_PER_PAGE = 6;

interface ProductsClientProps {
    products: Product[];
}

export default function ProductsClient({ products }: ProductsClientProps) {
    const [materialFilter, setMaterialFilter] = useState('All');
    const [occasionFilter, setOccasionFilter] = useState('All');
    const [colorFilter, setColorFilter] = useState('All');
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

    const filtered = useMemo(() => {
        return products.filter((p: Product) => {
            if (materialFilter !== 'All') {
                const mat = (p.material || '').toLowerCase();
                if (!mat.includes(materialFilter.toLowerCase())) return false;
            }
            if (occasionFilter !== 'All') {
                const tags = p.tags.map((t) => t.toLowerCase());
                if (!tags.some((t) => t.includes(occasionFilter.toLowerCase()))) return false;
            }
            if (colorFilter !== 'All') {
                const hasColor = p.variants.some((v) =>
                    v.selectedOptions.some(
                        (o) => o.name === 'Color' && o.value.toLowerCase().includes(colorFilter.toLowerCase())
                    )
                );
                if (!hasColor) return false;
            }
            return true;
        });
    }, [products, materialFilter, occasionFilter, colorFilter]);

    const visibleProducts = filtered.slice(0, visibleCount);
    const hasMore = visibleCount < filtered.length;

    return (
        <div className="products-page">
            {/* Header */}
            <div className="products-header">
                <div className="container">
                    <h1 className="heading-xl products-title">Shop All</h1>
                    <p className="products-subtitle">
                        Every piece, crafted by hand. Every thread, chosen with care.
                    </p>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar">
                <div className="container">
                    <div className="filter-row">
                        <div className="filter-group">
                            <span className="filter-label">Material</span>
                            <div className="filter-pills">
                                {MATERIALS.map((m) => (
                                    <button
                                        key={m}
                                        className={`filter-pill ${materialFilter === m ? 'filter-pill--active' : ''}`}
                                        onClick={() => {
                                            setMaterialFilter(m);
                                            setVisibleCount(ITEMS_PER_PAGE);
                                        }}
                                    >
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="filter-group">
                            <span className="filter-label">Occasion</span>
                            <div className="filter-pills">
                                {OCCASIONS.map((o) => (
                                    <button
                                        key={o}
                                        className={`filter-pill ${occasionFilter === o ? 'filter-pill--active' : ''}`}
                                        onClick={() => {
                                            setOccasionFilter(o);
                                            setVisibleCount(ITEMS_PER_PAGE);
                                        }}
                                    >
                                        {o}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="filter-group">
                            <span className="filter-label">Color</span>
                            <div className="filter-pills">
                                {COLORS.map((c) => (
                                    <button
                                        key={c}
                                        className={`filter-pill ${colorFilter === c ? 'filter-pill--active' : ''}`}
                                        onClick={() => {
                                            setColorFilter(c);
                                            setVisibleCount(ITEMS_PER_PAGE);
                                        }}
                                    >
                                        {c}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <section className="products-grid-section">
                <div className="container">
                    {filtered.length === 0 ? (
                        <div className="products-empty">
                            <p className="heading-md">No pieces match your selection</p>
                            <button
                                className="btn-text"
                                onClick={() => {
                                    setMaterialFilter('All');
                                    setOccasionFilter('All');
                                    setColorFilter('All');
                                }}
                            >
                                Clear all filters
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="products-grid">
                                {visibleProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                            {hasMore && (
                                <div className="load-more">
                                    <button
                                        className="btn-text"
                                        onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                                    >
                                        Load more
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            <style jsx>{`
        .products-page {
          padding-top: 72px;
        }

        .products-header {
          padding: 4rem 0 2rem;
          text-align: center;
        }

        .products-title {
          margin-bottom: 0.75rem;
        }

        .products-subtitle {
          font-family: var(--font-heading);
          font-style: italic;
          font-size: 16px;
          color: var(--dusty-rose);
          letter-spacing: 0.03em;
        }

        /* Filter Bar */
        .filter-bar {
          position: sticky;
          top: 72px;
          z-index: 50;
          background-color: var(--ivory);
          border-bottom: 1px solid var(--linen-light);
          padding: 1rem 0;
        }

        .filter-row {
          display: flex;
          gap: 2rem;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .filter-row::-webkit-scrollbar {
          display: none;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .filter-label {
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--rose-muted);
          white-space: nowrap;
        }

        .filter-pills {
          display: flex;
          gap: 0.375rem;
        }

        .filter-pill {
          font-family: var(--font-body);
          font-size: 12px;
          letter-spacing: 0.04em;
          padding: 6px 14px;
          border: 1px solid var(--raw-linen);
          color: var(--charcoal-light);
          background: transparent;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .filter-pill:hover {
          border-color: var(--charcoal);
          color: var(--charcoal);
        }

        .filter-pill--active {
          background-color: var(--charcoal);
          border-color: var(--charcoal);
          color: var(--ivory);
        }

        /* Grid */
        .products-grid-section {
          padding: 3rem 0 6rem;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .products-empty {
          text-align: center;
          padding: 4rem 0;
        }

        .products-empty .heading-md {
          margin-bottom: 1rem;
          color: var(--charcoal-light);
        }

        .load-more {
          text-align: center;
          margin-top: 3rem;
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .products-page {
            padding-top: 60px;
          }

          .filter-bar {
            top: 60px;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .filter-row {
            gap: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            gap: 0.75rem;
          }
        }
      `}</style>
        </div>
    );
}
