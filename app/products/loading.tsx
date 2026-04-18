'use client';

import React from 'react';

export default function ProductsLoading() {
  return (
    <div className="loading-page">
      <div className="container">
        {/* Header skeleton */}
        <div className="loading-header">
          <div className="skeleton loading-title-bar" />
          <div className="skeleton loading-subtitle-bar" />
        </div>

        {/* Filter skeleton */}
        <div className="loading-filters">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton loading-pill" />
          ))}
        </div>

        {/* Grid skeleton */}
        <div className="loading-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="loading-card">
              <div className="skeleton loading-image" />
              <div className="skeleton loading-name" />
              <div className="skeleton loading-material" />
              <div className="skeleton loading-price" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .loading-page {
          padding-top: 100px;
          padding-bottom: 4rem;
        }

        .loading-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .loading-title-bar {
          width: 200px;
          height: 36px;
          margin: 0 auto 0.75rem;
        }

        .loading-subtitle-bar {
          width: 320px;
          height: 18px;
          margin: 0 auto;
        }

        .loading-filters {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 3rem;
          justify-content: center;
        }

        .loading-pill {
          width: 80px;
          height: 32px;
        }

        .loading-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .loading-image {
          aspect-ratio: 3/4;
          width: 100%;
          margin-bottom: 14px;
        }

        .loading-name {
          width: 70%;
          height: 20px;
          margin-bottom: 6px;
        }

        .loading-material {
          width: 40%;
          height: 12px;
          margin-bottom: 8px;
        }

        .loading-price {
          width: 25%;
          height: 16px;
        }

        @media (max-width: 1200px) {
          .loading-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .loading-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
