'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCart, cartCount } = useCart();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check on initial load

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <div id="hero-sentinel" ref={sentinelRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '1px' }} />
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--transparent'}`}>
        <div className="navbar__inner">
          {/* Logo */}
          <Link href="/" className="navbar__logo">
            <Image src="/logo2.png" alt="Rosiva" width={70} height={70} priority className="navbar__logo-img" />
          </Link>

          {/* Desktop Nav */}
          <div className="navbar__links">
            <Link href="/products" className="navbar__link">Shop</Link>
            <Link href="/products" className="navbar__link">Collections</Link>
            <Link href="/" className="navbar__link">About</Link>
            <Link href="/" className="navbar__link">Craft</Link>
          </div>

          {/* Right Actions */}
          <div className="navbar__actions">
            {/* Search Icon */}
            <button className="navbar__icon-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {/* Cart Icon */}
            <button className="navbar__icon-btn navbar__cart-btn" onClick={openCart} aria-label="Open cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="navbar__cart-count">{cartCount}</span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              className="navbar__hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className={`navbar__hamburger-line ${mobileOpen ? 'open' : ''}`} />
              <span className={`navbar__hamburger-line ${mobileOpen ? 'open' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      {mobileOpen && (
        <div className="mobile-nav" onClick={() => setMobileOpen(false)}>
          <div className="mobile-nav__inner" onClick={(e) => e.stopPropagation()}>
            <button
              className="mobile-nav__close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
            <nav className="mobile-nav__links">
              <Link href="/products" onClick={() => setMobileOpen(false)}>Shop</Link>
              <Link href="/products" onClick={() => setMobileOpen(false)}>Collections</Link>
              <Link href="/" onClick={() => setMobileOpen(false)}>About</Link>
              <Link href="/" onClick={() => setMobileOpen(false)}>Craft</Link>
            </nav>
            <p className="mobile-nav__tagline">Wrapped in intention.</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1.5rem 2rem 0;
          pointer-events: none;
        }

        .navbar__inner {
          pointer-events: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: var(--max-width);
          margin: 0 auto;
          height: 72px;
          padding: 0 0.5rem;
          transition: background-color 0.4s ease, box-shadow 0.4s ease, border-radius 0.4s ease, padding 0.4s ease;
        }

        .navbar--scrolled .navbar__inner {
          background-color: var(--ivory);
          box-shadow: 0 12px 40px rgba(28, 28, 26, 0.08);
          border-radius: 50px;
          padding: 0 2rem;
        }

        .navbar--transparent .navbar__link,
        .navbar--transparent .navbar__icon-btn {
          color: var(--ivory);
        }

        .navbar--transparent .navbar__link::after {
          background-color: var(--ivory);
        }

        .navbar--transparent .navbar__hamburger-line {
          background-color: var(--ivory);
        }

        .navbar--transparent .navbar__logo-img {
          filter: brightness(0) invert(1);
        }

        .navbar__logo {
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          z-index: 2;
        }
        
        .navbar__logo-img {
          width: 48px;
          height: 48px;
          object-fit: contain;
        }

        .navbar__links {
          display: flex;
          gap: 3.5rem;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }

        .navbar__link {
          font-family: var(--font-body);
          font-size: 14.5px;
          font-weight: 400;
          letter-spacing: 0.015em;
          text-transform: capitalize;
          color: var(--charcoal);
          text-decoration: none;
          transition: opacity 0.3s ease;
          position: relative;
          padding: 8px 4px;
        }

        .navbar__link:hover {
          opacity: 0.5;
        }

        .navbar__actions {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          z-index: 2;
        }

        .navbar__icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          color: var(--charcoal);
          transition: opacity 0.2s ease;
        }

        .navbar__icon-btn:hover {
          opacity: 0.6;
        }

        .navbar__cart-btn {
          position: relative;
        }

        .navbar__cart-count {
          position: absolute;
          top: -4px;
          right: -8px;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--terracotta);
          color: var(--ivory);
          font-size: 10px;
          font-weight: 700;
          border-radius: 50%;
          line-height: 1;
        }

        .navbar__hamburger {
          display: none;
          flex-direction: column;
          gap: 6px;
          padding: 4px;
        }

        .navbar__hamburger-line {
          display: block;
          width: 22px;
          height: 1.5px;
          background-color: var(--charcoal);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .navbar__hamburger-line.open:first-child {
          transform: rotate(45deg) translateY(3.75px);
        }

        .navbar__hamburger-line.open:last-child {
          transform: rotate(-45deg) translateY(-3.75px);
        }

        /* Mobile Overlay */
        .mobile-nav {
          position: fixed;
          inset: 0;
          z-index: 99;
          background-color: var(--ivory);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease forwards;
        }

        .mobile-nav__inner {
          text-align: center;
          padding: 2rem;
        }

        .mobile-nav__close {
          position: absolute;
          top: 24px;
          right: 24px;
          font-size: 20px;
          color: var(--charcoal);
          padding: 8px;
        }

        .mobile-nav__links {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .mobile-nav__links a {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 6vw, 3rem);
          font-weight: 400;
          letter-spacing: 0.06em;
          color: var(--charcoal);
          text-decoration: none;
          transition: opacity 0.2s ease;
        }

        .mobile-nav__links a:hover {
          opacity: 0.6;
        }

        .mobile-nav__tagline {
          margin-top: 3rem;
          font-family: var(--font-heading);
          font-style: italic;
          font-size: 16px;
          color: var(--dusty-rose);
          letter-spacing: 0.04em;
        }

        @media (max-width: 768px) {
          .navbar__links {
            display: none;
          }

          .navbar__hamburger {
            display: flex;
          }

          .navbar {
            padding: 1rem 0.5rem 0;
          }

          .navbar__inner {
            height: 60px;
            padding-left: 0.25rem !important;
            padding-right: 1.25rem;
          }

          .navbar__logo-img {
            width: 50px !important;
            height: 50px !important;
          }

          .navbar__logo {
            margin-left: -5px;
          }
        }
      `}</style>
    </>
  );
}
