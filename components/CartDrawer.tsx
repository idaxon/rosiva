'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/shopify';

export default function CartDrawer() {
    const { items, cartOpen, closeCart, cartCount, subtotal, removeFromCart, updateQuantity, checkoutUrl } = useCart();

    return (
        <>
            {/* Overlay */}
            <div
                className={`cart-overlay ${cartOpen ? 'cart-overlay--visible' : ''}`}
                onClick={closeCart}
                aria-hidden="true"
            />

            {/* Drawer */}
            <aside className={`cart-drawer ${cartOpen ? 'cart-drawer--open' : ''}`} aria-label="Shopping cart">
                <div className="cart-drawer__header">
                    <h2 className="cart-drawer__title">
                        Your Bag{cartCount > 0 ? ` (${cartCount})` : ''}
                    </h2>
                    <button className="cart-drawer__close" onClick={closeCart} aria-label="Close cart">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {items.length === 0 ? (
                    <div className="cart-drawer__empty">
                        {/* Simple folded scarf SVG */}
                        <svg className="cart-drawer__empty-icon" width="80" height="80" viewBox="0 0 80 80" fill="none">
                            <path d="M20 55 C20 55, 25 30, 40 30 C55 30, 60 55, 60 55" stroke="var(--raw-linen)" strokeWidth="1.5" fill="none" />
                            <path d="M15 58 C15 58, 20 35, 40 35 C60 35, 65 58, 65 58" stroke="var(--dusty-rose)" strokeWidth="1" fill="none" opacity="0.5" />
                            <line x1="20" y1="55" x2="60" y2="55" stroke="var(--raw-linen)" strokeWidth="1.5" />
                            <path d="M25 55 L25 62 Q40 68 55 62 L55 55" stroke="var(--raw-linen)" strokeWidth="1" fill="none" />
                        </svg>
                        <p className="cart-drawer__empty-text">Your bag is empty</p>
                        <Link href="/products" className="cart-drawer__empty-link" onClick={closeCart}>
                            Explore Collection
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="cart-drawer__items">
                            {items.map((item) => (
                                <div key={item.variantId} className="cart-item">
                                    <div className="cart-item__image">
                                        {item.product.images[0] && (
                                            <img
                                                src={item.product.images[0].url}
                                                alt={item.product.title}
                                            />
                                        )}
                                    </div>
                                    <div className="cart-item__details">
                                        <h3 className="cart-item__name">{item.product.title}</h3>
                                        <p className="cart-item__variant">{item.variant.title}</p>
                                        <div className="cart-item__quantity">
                                            <button
                                                className="cart-item__qty-btn"
                                                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                                                aria-label="Decrease quantity"
                                            >
                                                –
                                            </button>
                                            <span className="cart-item__qty-value">{item.quantity}</span>
                                            <button
                                                className="cart-item__qty-btn"
                                                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <div className="cart-item__right">
                                        <button
                                            className="cart-item__remove"
                                            onClick={() => removeFromCart(item.variantId)}
                                            aria-label="Remove item"
                                        >
                                            ✕
                                        </button>
                                        <span className="cart-item__price">
                                            {formatPrice(
                                                (parseFloat(item.variant.price.amount) * item.quantity).toFixed(2)
                                            )}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-drawer__footer">
                            <div className="cart-drawer__subtotal">
                                <span>Subtotal</span>
                                <span>{subtotal}</span>
                            </div>
                            <a
                                href={checkoutUrl}
                                className="btn-primary cart-drawer__checkout"
                            >
                                Proceed to Checkout
                            </a>
                        </div>
                    </>
                )}
            </aside>

            <style jsx>{`
        .cart-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(28, 28, 26, 0.4);
          z-index: 200;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.35s ease-in-out, visibility 0.35s ease-in-out;
        }

        .cart-overlay--visible {
          opacity: 1;
          visibility: visible;
        }

        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 420px;
          max-width: 100vw;
          height: 100vh;
          height: 100dvh;
          background-color: var(--ivory);
          z-index: 201;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.35s ease-in-out;
        }

        .cart-drawer--open {
          transform: translateX(0);
        }

        .cart-drawer__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 1.75rem;
          border-bottom: 1px solid var(--raw-linen);
          flex-shrink: 0;
        }

        .cart-drawer__title {
          font-family: var(--font-heading);
          font-size: 22px;
          font-weight: 400;
          letter-spacing: 0.02em;
        }

        .cart-drawer__close {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          color: var(--charcoal);
          transition: opacity 0.2s ease;
        }

        .cart-drawer__close:hover {
          opacity: 0.5;
        }

        /* Empty State */
        .cart-drawer__empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          gap: 1rem;
        }

        .cart-drawer__empty-icon {
          margin-bottom: 0.5rem;
          opacity: 0.7;
        }

        .cart-drawer__empty-text {
          font-family: var(--font-heading);
          font-size: 20px;
          font-weight: 400;
          color: var(--charcoal);
          letter-spacing: 0.02em;
        }

        .cart-drawer__empty-link {
          font-family: var(--font-body);
          font-size: 13px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--charcoal);
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 1px;
          transition: opacity 0.2s ease;
        }

        .cart-drawer__empty-link:hover {
          opacity: 0.5;
        }

        /* Items */
        .cart-drawer__items {
          flex: 1;
          overflow-y: auto;
          padding: 1.25rem 1.75rem;
        }

        .cart-item {
          display: flex;
          gap: 1rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--linen-light);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item__image {
          width: 72px;
          height: 72px;
          overflow: hidden;
          flex-shrink: 0;
          background-color: var(--linen-light);
        }

        .cart-item__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cart-item__details {
          flex: 1;
          min-width: 0;
        }

        .cart-item__name {
          font-family: var(--font-heading);
          font-size: 15px;
          font-weight: 500;
          margin-bottom: 2px;
          line-height: 1.3;
        }

        .cart-item__variant {
          font-family: var(--font-body);
          font-size: 12px;
          color: var(--rose-muted);
          margin-bottom: 10px;
        }

        .cart-item__quantity {
          display: inline-flex;
          align-items: center;
          gap: 0;
          border: 1px solid var(--raw-linen);
        }

        .cart-item__qty-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          font-size: 14px;
          color: var(--charcoal);
          transition: background-color 0.2s ease;
        }

        .cart-item__qty-btn:hover {
          background-color: var(--linen-light);
        }

        .cart-item__qty-value {
          width: 28px;
          text-align: center;
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 500;
        }

        .cart-item__right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: space-between;
          flex-shrink: 0;
        }

        .cart-item__remove {
          font-size: 12px;
          color: var(--rose-muted);
          padding: 2px;
          transition: color 0.2s ease;
        }

        .cart-item__remove:hover {
          color: var(--charcoal);
        }

        .cart-item__price {
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 500;
        }

        /* Footer */
        .cart-drawer__footer {
          padding: 1.5rem 1.75rem;
          border-top: 1px solid var(--raw-linen);
          flex-shrink: 0;
        }

        .cart-drawer__subtotal {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 500;
        }

        .cart-drawer__checkout {
          text-decoration: none;
          text-align: center;
        }

        @media (max-width: 480px) {
          .cart-drawer {
            width: 100vw;
          }
        }
      `}</style>
        </>
    );
}
