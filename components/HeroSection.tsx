'use client';

import React from 'react';

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <video
          className="hero__video"
          src="/main.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero__overlay" />
        <div className="hero__grain" />
      </div>
      <div className="hero__content">
        <h1 className="hero__title animate-fade-in">Rosiva</h1>
        <p className="hero__tagline animate-fade-in-delayed">
          <em>Wrapped in intention.</em>
        </p>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero__bg {
          position: absolute;
          inset: 0;
          background-color: var(--charcoal);
        }

        .hero__video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: absolute;
          inset: 0;
        }

        .hero__overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(28, 28, 26, 0.55);
        }

        .hero__grain {
          position: absolute;
          inset: 0;
          opacity: 0.06;
          background-image: url("data:image/svg+xml,%3Csvg width='300' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 300px 300px;
          pointer-events: none;
        }

        .hero__content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 2rem;
        }

        .hero__title {
          font-family: var(--font-heading);
          font-size: clamp(4rem, 12vw, 7.5rem);
          font-weight: 400;
          letter-spacing: 0.15em;
          color: var(--ivory);
          text-transform: uppercase;
          line-height: 1;
          margin-bottom: 1.5rem;
        }

        .hero__tagline {
          font-family: var(--font-heading);
          font-size: clamp(1rem, 2.5vw, 1.5rem);
          font-weight: 400;
          color: var(--ivory);
          opacity: 0.9;
          letter-spacing: 0.06em;
        }

        @media (max-width: 768px) {
          .hero {
            min-height: 100dvh;
          }
          
          .hero__video {
            transform: scale(1.25);
          }
        }
      `}</style>
    </section>
  );
}
