'use client';

import React from 'react';
import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/lib/shopify';

interface HomeClientProps {
    products: Product[];
}

export default function HomeClient({ products }: HomeClientProps) {
    const newArrivals = products.slice(0, 4);

    return (
        <>
            <HeroSection />

            {/* The Story of a Scarf */}
            <section className="section story-section">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-image linen-texture">
                            <svg width="100%" height="100%" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
                                <rect width="500" height="500" fill="#D9CFC0" />
                                <text x="250" y="250" textAnchor="middle" dy=".3em" fontFamily="Georgia" fontSize="16" fill="#A89580" opacity="0.5">The Story of a Scarf</text>
                            </svg>
                        </div>
                        <div className="story-content">
                            <h2 className="heading-xl story-heading">The Story of a Scarf</h2>
                            <div className="story-text">
                                <p>
                                    A scarf is never just a scarf. It begins its life in someone's hands —
                                    fingers pressing wooden blocks into cloth, or feeding silk threads through
                                    a loom with the patience of a season turning. Every fold carries a memory
                                    of that making.
                                </p>
                                <p>
                                    Draped over your shoulders on a cool evening, it becomes a wrap —
                                    a quiet embrace. Twisted around your wrist, it becomes a bracelet of
                                    colour. Tied through the handle of a leather bag, it becomes a signature,
                                    something distinctly yours.
                                </p>
                                <p>
                                    At home, it transforms again. Laid across a table, it becomes a runner —
                                    a thread of beauty through your day. Pinned to a wall, it becomes art,
                                    a window into the landscape of its origin. A scarf travels with you,
                                    adapts to you, and ages alongside you.
                                </p>
                                <p>
                                    This is what we mean when we say a Rosiva piece is not an accessory.
                                    It is a companion — quiet, versatile, endlessly generous with its
                                    presence.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* New Arrivals */}
            <section className="section arrivals-section">
                <div className="container">
                    <h2 className="heading-xl section-title">New Arrivals</h2>
                    <div className="arrivals-grid">
                        {newArrivals.map((product, i) => (
                            <ProductCard key={product.id} product={product} priority={i < 2} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Many Ways to Wear */}
            <section className="section ways-section">
                <div className="container">
                    <h2 className="heading-xl section-title">Many Ways to Wear</h2>
                    <div className="ways-grid">
                        <div className="ways-item ways-item--tall">
                            <div className="ways-image">
                                <svg width="100%" height="100%" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="400" height="600" fill="hsl(28, 22%, 82%)" />
                                    <text x="200" y="300" textAnchor="middle" fontFamily="Georgia" fontSize="14" fill="hsl(28, 22%, 58%)" opacity="0.5">As a Shawl</text>
                                </svg>
                            </div>
                            <p className="ways-caption">As a Shawl</p>
                        </div>
                        <div className="ways-item ways-item--square">
                            <div className="ways-image">
                                <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="400" height="400" fill="hsl(18, 18%, 78%)" />
                                    <text x="200" y="200" textAnchor="middle" fontFamily="Georgia" fontSize="14" fill="hsl(18, 18%, 54%)" opacity="0.5">As a Headscarf</text>
                                </svg>
                            </div>
                            <p className="ways-caption">As a Headscarf</p>
                        </div>
                        <div className="ways-item ways-item--wide">
                            <div className="ways-image">
                                <svg width="100%" height="100%" viewBox="0 0 600 350" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="600" height="350" fill="hsl(35, 20%, 80%)" />
                                    <text x="300" y="175" textAnchor="middle" fontFamily="Georgia" fontSize="14" fill="hsl(35, 20%, 56%)" opacity="0.5">As a Belt</text>
                                </svg>
                            </div>
                            <p className="ways-caption">As a Belt</p>
                        </div>
                        <div className="ways-item ways-item--square">
                            <div className="ways-image">
                                <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="400" height="400" fill="hsl(22, 16%, 76%)" />
                                    <text x="200" y="200" textAnchor="middle" fontFamily="Georgia" fontSize="14" fill="hsl(22, 16%, 52%)" opacity="0.5">Bag Accessory</text>
                                </svg>
                            </div>
                            <p className="ways-caption">Bag Accessory</p>
                        </div>
                        <div className="ways-item ways-item--tall">
                            <div className="ways-image">
                                <svg width="100%" height="100%" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="400" height="600" fill="hsl(32, 15%, 84%)" />
                                    <text x="200" y="300" textAnchor="middle" fontFamily="Georgia" fontSize="14" fill="hsl(32, 15%, 60%)" opacity="0.5">Table Runner</text>
                                </svg>
                            </div>
                            <p className="ways-caption">Table Runner</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Materials We Love */}
            <section className="section materials-section">
                <div className="container">
                    <h2 className="heading-xl section-title">Materials We Love</h2>
                    <div className="horizontal-scroll materials-scroll">
                        {[
                            { name: 'Linen', color: '#D9CFC0', textColor: '#8A7D6F' },
                            { name: 'Silk', color: '#E8DDD0', textColor: '#9E8F7E' },
                            { name: 'Wool', color: '#C5BAA8', textColor: '#7A6E5E' },
                            { name: 'Block-Print Cotton', color: '#D4C4B0', textColor: '#8A7A66' },
                            { name: 'Embroidered Net', color: '#E5DDD5', textColor: '#9A8E82' },
                            { name: 'Cashmere', color: '#E0D5C8', textColor: '#8E8275' },
                            { name: 'Pashmina', color: '#DDD0C0', textColor: '#8A7D6A' },
                        ].map((material) => (
                            <div key={material.name} className="material-chip">
                                <div className="material-swatch" style={{ backgroundColor: material.color }}>
                                    <svg width="100%" height="100%" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
                                        <filter id={`grain-${material.name}`}>
                                            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
                                        </filter>
                                        <rect width="160" height="160" fill={material.color} />
                                        <rect width="160" height="160" filter={`url(#grain-${material.name})`} opacity="0.06" />
                                    </svg>
                                </div>
                                <span className="material-name" style={{ color: material.textColor }}>{material.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style jsx>{`
        /* Story Section */
        .story-section {
          background-color: var(--ivory);
        }

        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .story-image {
          aspect-ratio: 1;
          overflow: hidden;
        }

        .story-image svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .story-heading {
          margin-bottom: 2rem;
        }

        .story-text p {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.8;
          color: var(--charcoal-light);
          margin-bottom: 1.25rem;
        }

        .story-text p:last-child {
          margin-bottom: 0;
        }

        /* New Arrivals */
        .arrivals-section {
          background-color: var(--ivory);
        }

        .section-title {
          text-align: center;
          margin-bottom: 3rem;
        }

        .arrivals-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        /* Many Ways to Wear */
        .ways-section {
          background-color: var(--ivory);
        }

        .ways-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: auto auto;
          gap: 1.25rem;
        }

        .ways-item--tall {
          grid-row: span 2;
        }

        .ways-image {
          overflow: hidden;
          background-color: var(--linen-light);
        }

        .ways-image svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .ways-item--tall .ways-image {
          aspect-ratio: 2/3;
        }

        .ways-item--square .ways-image {
          aspect-ratio: 1;
        }

        .ways-item--wide .ways-image {
          aspect-ratio: 5/3;
        }

        .ways-caption {
          font-family: var(--font-body);
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--charcoal-light);
          margin-top: 0.75rem;
        }

        /* Materials */
        .materials-section {
          background-color: var(--ivory);
          padding-bottom: 6rem;
        }

        .materials-scroll {
          padding-bottom: 1rem;
        }

        .material-chip {
          flex: 0 0 auto;
          width: 160px;
          text-align: center;
        }

        .material-swatch {
          width: 160px;
          height: 160px;
          overflow: hidden;
          margin-bottom: 0.75rem;
        }

        .material-swatch svg {
          display: block;
        }

        .material-name {
          font-family: var(--font-body);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        @media (max-width: 1024px) {
          .arrivals-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .arrivals-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .ways-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: auto;
          }

          .ways-item--tall {
            grid-row: auto;
          }

          .ways-item--tall .ways-image {
            aspect-ratio: 3/4;
          }

          .ways-item--wide .ways-image {
            aspect-ratio: 4/3;
          }
        }

        @media (max-width: 480px) {
          .arrivals-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 1rem;
            padding-bottom: 0.5rem;
            scrollbar-width: none;
          }

          .arrivals-grid::-webkit-scrollbar {
            display: none;
          }

          .arrivals-grid > :global(*) {
            flex: 0 0 75%;
            scroll-snap-align: start;
          }
        }
      `}</style>
        </>
    );
}
