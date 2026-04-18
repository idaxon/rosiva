// ============================================
// Shopify Storefront API Client
// ============================================

export interface ShopifyImage {
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: {
    amount: string;
    currencyCode: string;
  };
  selectedOptions: {
    name: string;
    value: string;
  }[];
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  tags: string[];
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  images: ShopifyImage[];
  variants: ProductVariant[];
  material?: string;
  badge?: string;
}

export interface CartItem {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      title: string;
      handle: string;
      images: ShopifyImage[];
    };
    price: {
      amount: string;
      currencyCode: string;
    };
    selectedOptions: {
      name: string;
      value: string;
    }[];
  };
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
  lines: CartItem[];
}

// ============================================
// Shopify Fetch
// ============================================

const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || '';
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';

async function shopifyFetch<T>({
  query,
  variables,
}: {
  query: string;
  variables?: Record<string, unknown>;
}): Promise<T> {
  if (!domain || !storefrontAccessToken) {
    throw new Error('Shopify credentials not configured');
  }

  const url = `https://${domain}/api/2024-01/graphql.json`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Shopify API error: ${response.status}`);
  }

  const json = await response.json();

  if (json.errors) {
    throw new Error(json.errors[0].message);
  }

  return json.data;
}

// ============================================
// GraphQL Queries
// ============================================

const GET_ALL_PRODUCTS = `
  query GetAllProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          descriptionHtml
          tags
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 4) {
            edges {
              node {
                url
                altText
                width
                height
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                availableForSale
                price {
                  amount
                  currencyCode
                }
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
        }
      }
    }
  }
`;

const GET_PRODUCT_BY_HANDLE = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      tags
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 8) {
        edges {
          node {
            url
            altText
            width
            height
          }
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
    }
  }
`;

const CREATE_CART = `
  mutation CreateCart {
    cartCreate {
      cart {
        id
        checkoutUrl
      }
    }
  }
`;

const ADD_TO_CART = `
  mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
        }
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    title
                    handle
                    images(first: 1) {
                      edges {
                        node {
                          url
                          altText
                          width
                          height
                        }
                      }
                    }
                  }
                  price {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

const GET_CART = `
  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      id
      checkoutUrl
      totalQuantity
      cost {
        subtotalAmount {
          amount
          currencyCode
        }
      }
      lines(first: 50) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
                product {
                  title
                  handle
                  images(first: 1) {
                    edges {
                      node {
                        url
                        altText
                        width
                        height
                      }
                    }
                  }
                }
                price {
                  amount
                  currencyCode
                }
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
        }
      }
    }
  }
`;

// ============================================
// Mock Data (for development without Shopify)
// ============================================

const PLACEHOLDER_IMG = (hue: number, sat: number = 20, light: number = 78): ShopifyImage => ({
  url: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='800' viewBox='0 0 600 800'%3E%3Crect fill='hsl(${hue},${sat}%25,${light}%25)' width='600' height='800'/%3E%3Ctext x='300' y='400' text-anchor='middle' dy='.3em' font-family='Georgia' font-size='18' fill='hsl(${hue},${sat}%25,${light - 30}%25)' opacity='0.5'%3ERosiva%3C/text%3E%3C/svg%3E`,
  altText: 'Product image',
  width: 600,
  height: 800,
});

const STYLED_IMG = (hue: number, sat: number = 15, light: number = 72): ShopifyImage => ({
  url: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='800' viewBox='0 0 600 800'%3E%3Crect fill='hsl(${hue},${sat}%25,${light}%25)' width='600' height='800'/%3E%3Ccircle cx='300' cy='350' r='120' fill='none' stroke='hsl(${hue},${sat}%25,${light - 20}%25)' stroke-width='1' opacity='0.3'/%3E%3Ctext x='300' y='500' text-anchor='middle' font-family='Georgia' font-size='14' fill='hsl(${hue},${sat}%25,${light - 25}%25)' opacity='0.4'%3EStyled%3C/text%3E%3C/svg%3E`,
  altText: 'Styled product image',
  width: 600,
  height: 800,
});

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    handle: 'madder-silk-wrap',
    title: 'The Madder Silk Wrap',
    description: 'Hand-dyed with madder root in small batches. A generous silk wrap that drapes like water and holds warmth like a whisper. Each piece carries the gentle imperfections of a handmade process — no two are identical.',
    descriptionHtml: '<p>Hand-dyed with madder root in small batches. A generous silk wrap that drapes like water and holds warmth like a whisper. Each piece carries the gentle imperfections of a handmade process — no two are identical.</p>',
    tags: ['silk', 'new', 'wrap'],
    priceRange: { minVariantPrice: { amount: '185.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(25, 25, 80), STYLED_IMG(25, 25, 75), PLACEHOLDER_IMG(30, 20, 82), PLACEHOLDER_IMG(20, 30, 78)],
    variants: [
      { id: 'var-1a', title: 'Terracotta / One Size', availableForSale: true, price: { amount: '185.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Terracotta' }, { name: 'Size', value: 'One Size' }] },
      { id: 'var-1b', title: 'Dusty Rose / One Size', availableForSale: true, price: { amount: '185.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Dusty Rose' }, { name: 'Size', value: 'One Size' }] },
    ],
    material: 'Pure Silk',
    badge: 'New',
  },
  {
    id: 'prod-2',
    handle: 'hand-block-printed-stole',
    title: 'Hand Block Printed Stole',
    description: 'Printed by hand using centuries-old wooden blocks in Jaipur. The pattern tells the story of pomegranate blossoms — a symbol of abundance in Indian textile tradition. Lightweight cotton with a soft hand-feel.',
    descriptionHtml: '<p>Printed by hand using centuries-old wooden blocks in Jaipur. The pattern tells the story of pomegranate blossoms — a symbol of abundance in Indian textile tradition. Lightweight cotton with a soft hand-feel.</p>',
    tags: ['cotton', 'handmade', 'stole'],
    priceRange: { minVariantPrice: { amount: '120.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(35, 18, 82), STYLED_IMG(35, 18, 76), PLACEHOLDER_IMG(38, 15, 84), PLACEHOLDER_IMG(32, 20, 80)],
    variants: [
      { id: 'var-2a', title: 'Natural / S', availableForSale: true, price: { amount: '120.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Natural' }, { name: 'Size', value: 'S' }] },
      { id: 'var-2b', title: 'Natural / M', availableForSale: true, price: { amount: '120.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Natural' }, { name: 'Size', value: 'M' }] },
      { id: 'var-2c', title: 'Natural / L', availableForSale: true, price: { amount: '130.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Natural' }, { name: 'Size', value: 'L' }] },
    ],
    material: 'Block Print Cotton',
    badge: 'Handmade',
  },
  {
    id: 'prod-3',
    handle: 'wool-cashmere-evening-wrap',
    title: 'Wool & Cashmere Evening Wrap',
    description: 'A quiet luxury for cool evenings. Woven from the finest merino wool blended with cashmere, this wrap feels like being held. Deep charcoal with a barely-there herringbone pattern that reveals itself only up close.',
    descriptionHtml: '<p>A quiet luxury for cool evenings. Woven from the finest merino wool blended with cashmere, this wrap feels like being held. Deep charcoal with a barely-there herringbone pattern that reveals itself only up close.</p>',
    tags: ['wool', 'cashmere', 'wrap', 'evening'],
    priceRange: { minVariantPrice: { amount: '245.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(0, 5, 45), STYLED_IMG(0, 5, 40), PLACEHOLDER_IMG(0, 8, 50), PLACEHOLDER_IMG(0, 3, 42)],
    variants: [
      { id: 'var-3a', title: 'Charcoal / One Size', availableForSale: true, price: { amount: '245.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Charcoal' }, { name: 'Size', value: 'One Size' }] },
      { id: 'var-3b', title: 'Ivory / One Size', availableForSale: true, price: { amount: '245.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Ivory' }, { name: 'Size', value: 'One Size' }] },
    ],
    material: 'Wool & Cashmere',
  },
  {
    id: 'prod-4',
    handle: 'linen-summer-scarf',
    title: 'Linen Summer Scarf',
    description: 'Pure European flax linen, washed and softened to a cloud-like drape. This is the scarf you throw on with a white shirt, or tie around the handle of a woven bag. Effortless. Undone. Perfect.',
    descriptionHtml: '<p>Pure European flax linen, washed and softened to a cloud-like drape. This is the scarf you throw on with a white shirt, or tie around the handle of a woven bag. Effortless. Undone. Perfect.</p>',
    tags: ['linen', 'summer', 'scarf', 'new'],
    priceRange: { minVariantPrice: { amount: '95.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(42, 22, 84), STYLED_IMG(42, 22, 78), PLACEHOLDER_IMG(45, 18, 86), PLACEHOLDER_IMG(40, 25, 82)],
    variants: [
      { id: 'var-4a', title: 'Raw Linen / One Size', availableForSale: true, price: { amount: '95.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Raw Linen' }, { name: 'Size', value: 'One Size' }] },
      { id: 'var-4b', title: 'Sand / One Size', availableForSale: true, price: { amount: '95.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Sand' }, { name: 'Size', value: 'One Size' }] },
    ],
    material: 'Pure Linen',
    badge: 'New',
  },
  {
    id: 'prod-5',
    handle: 'embroidered-net-stole',
    title: 'Embroidered Net Stole',
    description: 'Delicate net fabric adorned with hand-embroidered floral motifs. This stole is an heirloom in the making — something your daughter will want to borrow. Wear it as a shawl over a dress, or pin it as a cape.',
    descriptionHtml: '<p>Delicate net fabric adorned with hand-embroidered floral motifs. This stole is an heirloom in the making — something your daughter will want to borrow. Wear it as a shawl over a dress, or pin it as a cape.</p>',
    tags: ['net', 'embroidered', 'stole', 'handmade'],
    priceRange: { minVariantPrice: { amount: '210.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(15, 15, 88), STYLED_IMG(15, 15, 82), PLACEHOLDER_IMG(18, 12, 90), PLACEHOLDER_IMG(12, 18, 86)],
    variants: [
      { id: 'var-5a', title: 'Ivory / One Size', availableForSale: true, price: { amount: '210.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Ivory' }, { name: 'Size', value: 'One Size' }] },
      { id: 'var-5b', title: 'Blush / One Size', availableForSale: true, price: { amount: '210.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Blush' }, { name: 'Size', value: 'One Size' }] },
    ],
    material: 'Embroidered Net',
    badge: 'Handmade',
  },
  {
    id: 'prod-6',
    handle: 'indigo-resist-print-scarf',
    title: 'Indigo Resist Print Scarf',
    description: 'Dyed using the ancient resist-printing technique of Dabu. Each scarf is dipped repeatedly in natural indigo — the color deepening with every pass. The result is a living blue that softens beautifully with age.',
    descriptionHtml: '<p>Dyed using the ancient resist-printing technique of Dabu. Each scarf is dipped repeatedly in natural indigo — the color deepening with every pass. The result is a living blue that softens beautifully with age.</p>',
    tags: ['cotton', 'handmade', 'scarf', 'indigo'],
    priceRange: { minVariantPrice: { amount: '135.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(220, 30, 45), STYLED_IMG(220, 30, 40), PLACEHOLDER_IMG(225, 25, 50), PLACEHOLDER_IMG(215, 35, 42)],
    variants: [
      { id: 'var-6a', title: 'Deep Indigo / S', availableForSale: true, price: { amount: '135.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Deep Indigo' }, { name: 'Size', value: 'S' }] },
      { id: 'var-6b', title: 'Deep Indigo / M', availableForSale: true, price: { amount: '135.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Deep Indigo' }, { name: 'Size', value: 'M' }] },
    ],
    material: 'Block Print Cotton',
    badge: 'Handmade',
  },
  {
    id: 'prod-7',
    handle: 'pashmina-shawl',
    title: 'The Pashmina Shawl',
    description: 'Woven from the finest Himalayan pashmina, this shawl is impossibly light yet enveloping. A single shawl takes weeks to weave on a traditional handloom. This is not fast fashion — it is slow, intentional craft.',
    descriptionHtml: '<p>Woven from the finest Himalayan pashmina, this shawl is impossibly light yet enveloping. A single shawl takes weeks to weave on a traditional handloom. This is not fast fashion — it is slow, intentional craft.</p>',
    tags: ['pashmina', 'wool', 'shawl', 'luxury'],
    priceRange: { minVariantPrice: { amount: '320.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(30, 12, 85), STYLED_IMG(30, 12, 80), PLACEHOLDER_IMG(33, 10, 87), PLACEHOLDER_IMG(27, 15, 83)],
    variants: [
      { id: 'var-7a', title: 'Natural Cream / One Size', availableForSale: true, price: { amount: '320.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Natural Cream' }, { name: 'Size', value: 'One Size' }] },
    ],
    material: 'Pure Pashmina',
  },
  {
    id: 'prod-8',
    handle: 'silk-twill-neck-scarf',
    title: 'Silk Twill Neck Scarf',
    description: 'A compact silk twill square — versatile enough for your neck, your hair, or your favourite handbag. The print is inspired by dried botanical specimens, rendered in earthy tones that pair with everything in your wardrobe.',
    descriptionHtml: '<p>A compact silk twill square — versatile enough for your neck, your hair, or your favourite handbag. The print is inspired by dried botanical specimens, rendered in earthy tones that pair with everything in your wardrobe.</p>',
    tags: ['silk', 'scarf', 'new', 'versatile'],
    priceRange: { minVariantPrice: { amount: '78.00', currencyCode: 'USD' } },
    images: [PLACEHOLDER_IMG(18, 28, 76), STYLED_IMG(18, 28, 70), PLACEHOLDER_IMG(22, 24, 78), PLACEHOLDER_IMG(14, 32, 74)],
    variants: [
      { id: 'var-8a', title: 'Botanical / One Size', availableForSale: true, price: { amount: '78.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Botanical' }, { name: 'Size', value: 'One Size' }] },
      { id: 'var-8b', title: 'Terracotta / One Size', availableForSale: true, price: { amount: '78.00', currencyCode: 'USD' }, selectedOptions: [{ name: 'Color', value: 'Terracotta' }, { name: 'Size', value: 'One Size' }] },
    ],
    material: 'Silk Twill',
    badge: 'New',
  },
];

// ============================================
// API Functions (with mock fallbacks)
// ============================================

const USE_MOCK = !domain || !storefrontAccessToken;

function flattenProducts(edges: { node: Product }[]): Product[] {
  return edges.map(({ node }) => ({
    ...node,
    images: (node.images as unknown as { edges: { node: ShopifyImage }[] }).edges?.map(
      (e: { node: ShopifyImage }) => e.node
    ) ?? node.images,
    variants: (node.variants as unknown as { edges: { node: ProductVariant }[] }).edges?.map(
      (e: { node: ProductVariant }) => e.node
    ) ?? node.variants,
  }));
}

export async function getAllProducts(): Promise<Product[]> {
  if (USE_MOCK) return MOCK_PRODUCTS;

  try {
    const data = await shopifyFetch<{
      products: { edges: { node: Product }[] };
    }>({
      query: GET_ALL_PRODUCTS,
      variables: { first: 50 },
    });
    return flattenProducts(data.products.edges);
  } catch {
    console.warn('Shopify API unavailable, using mock data');
    return MOCK_PRODUCTS;
  }
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (USE_MOCK) {
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
  }

  try {
    const data = await shopifyFetch<{
      productByHandle: Product | null;
    }>({
      query: GET_PRODUCT_BY_HANDLE,
      variables: { handle },
    });

    if (!data.productByHandle) return null;

    const p = data.productByHandle;
    return {
      ...p,
      images: (p.images as unknown as { edges: { node: ShopifyImage }[] }).edges?.map(
        (e: { node: ShopifyImage }) => e.node
      ) ?? p.images,
      variants: (p.variants as unknown as { edges: { node: ProductVariant }[] }).edges?.map(
        (e: { node: ProductVariant }) => e.node
      ) ?? p.variants,
    };
  } catch {
    console.warn('Shopify API unavailable, using mock data');
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
  }
}

export async function createCart(): Promise<{ cartId: string; checkoutUrl: string }> {
  if (USE_MOCK) {
    return { cartId: 'mock-cart-id', checkoutUrl: '#' };
  }

  const data = await shopifyFetch<{
    cartCreate: { cart: { id: string; checkoutUrl: string } };
  }>({
    query: CREATE_CART,
  });

  return {
    cartId: data.cartCreate.cart.id,
    checkoutUrl: data.cartCreate.cart.checkoutUrl,
  };
}

export async function addToCart(cartId: string, variantId: string, quantity: number = 1): Promise<Cart> {
  if (USE_MOCK) {
    return {
      id: cartId,
      checkoutUrl: '#',
      totalQuantity: quantity,
      cost: { subtotalAmount: { amount: '0', currencyCode: 'USD' } },
      lines: [],
    };
  }

  const data = await shopifyFetch<{
    cartLinesAdd: { cart: Cart };
  }>({
    query: ADD_TO_CART,
    variables: {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    },
  });

  return data.cartLinesAdd.cart;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  if (USE_MOCK) return null;

  try {
    const data = await shopifyFetch<{ cart: Cart | null }>({
      query: GET_CART,
      variables: { cartId },
    });
    return data.cart;
  } catch {
    return null;
  }
}

// ============================================
// Utilities
// ============================================

export function formatPrice(amount: string, currencyCode: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount));
}

export function getColorHex(colorName: string): string {
  const colors: Record<string, string> = {
    'Terracotta': '#B5714A',
    'Dusty Rose': '#C9A99A',
    'Charcoal': '#1C1C1A',
    'Ivory': '#F5F0E8',
    'Natural': '#D9CFC0',
    'Raw Linen': '#D9CFC0',
    'Sand': '#C9B99A',
    'Blush': '#D4AFA0',
    'Deep Indigo': '#2C3E6B',
    'Natural Cream': '#F0E8D8',
    'Botanical': '#8B7355',
  };
  return colors[colorName] || '#D9CFC0';
}
