'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
    Product,
    ProductVariant,
    createCart as shopifyCreateCart,
    addToCart as shopifyAddToCart,
    formatPrice,
} from '@/lib/shopify';

// ============================================
// Types
// ============================================

interface LocalCartItem {
    id: string;
    variantId: string;
    product: Product;
    variant: ProductVariant;
    quantity: number;
}

interface CartContextType {
    items: LocalCartItem[];
    cartOpen: boolean;
    cartCount: number;
    subtotal: string;
    addToCart: (product: Product, variant: ProductVariant, quantity?: number) => Promise<void>;
    removeFromCart: (variantId: string) => void;
    updateQuantity: (variantId: string, quantity: number) => void;
    openCart: () => void;
    closeCart: () => void;
    checkoutUrl: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// ============================================
// Provider
// ============================================

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<LocalCartItem[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [cartId, setCartId] = useState<string | null>(null);
    const [checkoutUrl, setCheckoutUrl] = useState('#');

    // Load cart from localStorage on mount
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem('rosiva-cart');
            const savedCartId = localStorage.getItem('rosiva-cart-id');
            const savedCheckoutUrl = localStorage.getItem('rosiva-checkout-url');

            if (savedCart) {
                setItems(JSON.parse(savedCart));
            }

            const currentCheckoutUrl = savedCheckoutUrl || '#';

            if (savedCartId) {
                setCartId(savedCartId);

                // Self-healing: if we have a cart but no checkout url, fetch it from Shopify
                if (currentCheckoutUrl === '#') {
                    import('@/lib/shopify').then(async ({ getCart }) => {
                        try {
                            const cart = await getCart(savedCartId);
                            if (cart && cart.checkoutUrl) {
                                setCheckoutUrl(cart.checkoutUrl);
                                localStorage.setItem('rosiva-checkout-url', cart.checkoutUrl);
                            } else {
                                // Invalid/expired cart
                                setCartId(null);
                                setItems([]);
                                localStorage.removeItem('rosiva-cart-id');
                                localStorage.removeItem('rosiva-cart');
                            }
                        } catch { }
                    });
                } else {
                    setCheckoutUrl(currentCheckoutUrl);
                }
            }
        } catch {
            // localStorage not available
        }
    }, []);

    // Persist cart to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('rosiva-cart', JSON.stringify(items));
        } catch {
            // localStorage not available
        }
    }, [items]);

    // Ensure a Shopify cart exists
    const ensureCart = useCallback(async () => {
        if (!cartId || checkoutUrl === '#') {
            try {
                const { cartId: newId, checkoutUrl: url } = await shopifyCreateCart();
                setCartId(newId);
                setCheckoutUrl(url);
                localStorage.setItem('rosiva-cart-id', newId);
                localStorage.setItem('rosiva-checkout-url', url);
                return newId;
            } catch {
                return null;
            }
        }
        return cartId;
    }, [cartId, checkoutUrl]);

    const addToCart = useCallback(async (product: Product, variant: ProductVariant, quantity = 1) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.variantId === variant.id);
            if (existing) {
                return prev.map((item) =>
                    item.variantId === variant.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [
                ...prev,
                {
                    id: `${product.id}-${variant.id}`,
                    variantId: variant.id,
                    product,
                    variant,
                    quantity,
                },
            ];
        });

        setCartOpen(true);

        // Try to sync with Shopify
        try {
            const cid = await ensureCart();
            if (cid) {
                await shopifyAddToCart(cid, variant.id, quantity);
            }
        } catch {
            // Continue with local cart even if API fails
        }
    }, [ensureCart]);

    const removeFromCart = useCallback((variantId: string) => {
        setItems((prev) => prev.filter((item) => item.variantId !== variantId));
    }, []);

    const updateQuantity = useCallback((variantId: string, quantity: number) => {
        if (quantity <= 0) {
            setItems((prev) => prev.filter((item) => item.variantId !== variantId));
            return;
        }
        setItems((prev) =>
            prev.map((item) =>
                item.variantId === variantId ? { ...item, quantity } : item
            )
        );
    }, []);

    const openCart = useCallback(() => setCartOpen(true), []);
    const closeCart = useCallback(() => setCartOpen(false), []);

    const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

    const subtotal = formatPrice(
        items
            .reduce(
                (sum, item) => sum + parseFloat(item.variant.price.amount) * item.quantity,
                0
            )
            .toFixed(2)
    );

    return (
        <CartContext.Provider
            value={{
                items,
                cartOpen,
                cartCount,
                subtotal,
                addToCart,
                removeFromCart,
                updateQuantity,
                openCart,
                closeCart,
                checkoutUrl,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// ============================================
// Hook
// ============================================

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
