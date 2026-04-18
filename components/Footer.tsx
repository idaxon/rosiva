'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Link href="/" className="footer__logo-link">
              <Image src="/logo2.png" alt="Rosiva" width={100} height={100} className="footer__wordmark" />
            </Link>
            <p className="footer__description">
              Scarves & stoles crafted with care — silk, wool, linen, and hand-block printed cotton.
            </p>
          </div>
          <div className="footer__nav">
            <div className="footer__nav-col">
              <Link href="/products" className="footer__link">Shop</Link>
              <Link href="/" className="footer__link">About</Link>
              <Link href="/" className="footer__link">Care Guide</Link>
            </div>
            <div className="footer__nav-col">
              <Link href="/" className="footer__link">Contact</Link>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__link">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© 2025 Rosiva. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--charcoal);
          color: var(--ivory);
          padding: 5rem 2rem 2rem;
          margin-top: auto;
        }

        .footer__inner {
          max-width: var(--max-width);
          margin: 0 auto;
        }

        .footer__top {
          display: flex;
          justify-content: space-between;
          gap: 4rem;
          padding-bottom: 4rem;
          border-bottom: 1px solid rgba(245, 240, 232, 0.12);
        }

        .footer__brand {
          max-width: 360px;
        }

        .footer__logo-link {
          display: inline-block;
          margin-bottom: 1.5rem;
        }

        .footer__wordmark {
          width: 64px;
          height: 64px;
          object-fit: contain;
        }

        .footer__description {
          font-family: var(--font-body);
          font-size: 14px;
          line-height: 1.7;
          color: rgba(245, 240, 232, 0.65);
        }

        .footer__nav {
          display: flex;
          gap: 4rem;
        }

        .footer__nav-col {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer__link {
          font-family: var(--font-body);
          font-size: 13px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: rgba(245, 240, 232, 0.65);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer__link:hover {
          color: var(--ivory);
        }

        .footer__bottom {
          padding-top: 2rem;
        }

        .footer__bottom p {
          font-family: var(--font-body);
          font-size: 12px;
          color: rgba(245, 240, 232, 0.35);
          letter-spacing: 0.02em;
        }

        @media (max-width: 768px) {
          .footer {
            padding: 3rem 1rem 1.5rem;
          }

          .footer__top {
            flex-direction: column;
            gap: 2.5rem;
            padding-bottom: 2.5rem;
          }

          .footer__nav {
            gap: 3rem;
          }
        }
      `}</style>
    </footer>
  );
}
