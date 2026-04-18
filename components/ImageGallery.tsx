'use client';

import React, { useState } from 'react';
import type { ShopifyImage } from '@/lib/shopify';

interface ImageGalleryProps {
    images: ShopifyImage[];
    productTitle: string;
}

export default function ImageGallery({ images, productTitle }: ImageGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images || images.length === 0) return null;

    return (
        <div className="gallery">
            {/* Main Image */}
            <div className="gallery__main">
                <img
                    src={images[activeIndex].url}
                    alt={images[activeIndex].altText || productTitle}
                    className="gallery__main-img"
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="gallery__thumbs">
                    {images.slice(0, 4).map((img, i) => (
                        <button
                            key={i}
                            className={`gallery__thumb ${i === activeIndex ? 'gallery__thumb--active' : ''}`}
                            onClick={() => setActiveIndex(i)}
                            aria-label={`View image ${i + 1}`}
                        >
                            <img
                                src={img.url}
                                alt={img.altText || `${productTitle} view ${i + 1}`}
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Mobile Carousel */}
            <div className="gallery__carousel">
                {images.map((img, i) => (
                    <div key={i} className="gallery__carousel-slide">
                        <img
                            src={img.url}
                            alt={img.altText || `${productTitle} view ${i + 1}`}
                        />
                    </div>
                ))}
            </div>

            <style jsx>{`
        .gallery {
          position: relative;
        }

        .gallery__main {
          aspect-ratio: 3/4;
          overflow: hidden;
          background-color: var(--linen-light);
          margin-bottom: 12px;
        }

        .gallery__main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.3s ease;
        }

        .gallery__thumbs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }

        .gallery__thumb {
          aspect-ratio: 1;
          overflow: hidden;
          padding: 0;
          cursor: pointer;
          border: 2px solid transparent;
          background: none;
          transition: border-color 0.2s ease;
        }

        .gallery__thumb--active {
          border-color: var(--charcoal);
        }

        .gallery__thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .gallery__carousel {
          display: none;
        }

        @media (max-width: 768px) {
          .gallery__main,
          .gallery__thumbs {
            display: none;
          }

          .gallery__carousel {
            display: flex;
            gap: 0;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }

          .gallery__carousel::-webkit-scrollbar {
            display: none;
          }

          .gallery__carousel-slide {
            flex: 0 0 100%;
            scroll-snap-align: start;
            aspect-ratio: 3/4;
            background-color: var(--linen-light);
          }

          .gallery__carousel-slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
      `}</style>
        </div>
    );
}
