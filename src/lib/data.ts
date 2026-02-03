import { Product } from './types';

// Placeholder image URLs - replace with actual product photography
const PLACEHOLDER_HERO = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80';
const PLACEHOLDER_IMAGES = {
    blazer: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    shirt: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    trousers: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
    overcoat: 'https://images.unsplash.com/photo-1544923246-77307dd628b0?w=800&q=80',
    tshirt: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    jacket: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
};

export const HERO_IMAGE = PLACEHOLDER_HERO;

export const products: Product[] = [
    {
        id: 'blazer-001',
        name: 'Midnight Structured Blazer',
        description: 'Impeccably tailored blazer in premium Italian wool. Features a slim silhouette with natural shoulder construction and hand-finished buttonholes.',
        price: 89500, // $895.00
        currency: 'USD',
        category: 'outerwear',
        sizes: [
            { name: 'S', available: true },
            { name: 'M', available: true },
            { name: 'L', available: true },
            { name: 'XL', available: false },
        ],
        images: [
            { url: PLACEHOLDER_IMAGES.blazer, alt: 'Midnight Structured Blazer', width: 800, height: 1000, isPrimary: true },
        ],
        inStock: true,
        createdAt: '2024-01-15',
    },
    {
        id: 'shirt-001',
        name: 'Oxford Cotton Dress Shirt',
        description: 'Crisp white dress shirt crafted from Egyptian cotton. Mother-of-pearl buttons and French seams throughout.',
        price: 32500, // $325.00
        currency: 'USD',
        category: 'tops',
        sizes: [
            { name: 'S', available: true },
            { name: 'M', available: true },
            { name: 'L', available: true },
            { name: 'XL', available: true },
        ],
        images: [
            { url: PLACEHOLDER_IMAGES.shirt, alt: 'Oxford Cotton Dress Shirt', width: 800, height: 1000, isPrimary: true },
        ],
        inStock: true,
        createdAt: '2024-01-10',
    },
    {
        id: 'trousers-001',
        name: 'Charcoal Tailored Trousers',
        description: 'Perfectly proportioned trousers in superfine merino wool. Features a medium rise with a tapered leg.',
        price: 47500, // $475.00
        currency: 'USD',
        category: 'bottoms',
        sizes: [
            { name: 'S', available: false },
            { name: 'M', available: true },
            { name: 'L', available: true },
            { name: 'XL', available: true },
        ],
        images: [
            { url: PLACEHOLDER_IMAGES.trousers, alt: 'Charcoal Tailored Trousers', width: 800, height: 1000, isPrimary: true },
        ],
        inStock: true,
        createdAt: '2024-01-08',
    },
    {
        id: 'overcoat-001',
        name: 'Camel Cashmere Overcoat',
        description: 'Luxurious overcoat in 100% cashmere. Single-breasted design with notch lapels and a relaxed silhouette.',
        price: 245000, // $2,450.00
        currency: 'USD',
        category: 'outerwear',
        sizes: [
            { name: 'M', available: true },
            { name: 'L', available: true },
            { name: 'XL', available: true },
        ],
        images: [
            { url: PLACEHOLDER_IMAGES.overcoat, alt: 'Camel Cashmere Overcoat', width: 800, height: 1000, isPrimary: true },
        ],
        inStock: true,
        createdAt: '2024-01-05',
    },
    {
        id: 'tshirt-001',
        name: 'Minimal Cotton Tee',
        description: 'Essential t-shirt in heavyweight organic cotton. Relaxed fit with ribbed crew neck.',
        price: 12500, // $125.00
        currency: 'USD',
        category: 'tops',
        sizes: [
            { name: 'XS', available: true },
            { name: 'S', available: true },
            { name: 'M', available: true },
            { name: 'L', available: true },
            { name: 'XL', available: true },
        ],
        images: [
            { url: PLACEHOLDER_IMAGES.tshirt, alt: 'Minimal Cotton Tee', width: 800, height: 1000, isPrimary: true },
        ],
        inStock: true,
        createdAt: '2024-01-12',
    },
    {
        id: 'jacket-001',
        name: 'Leather Bomber Jacket',
        description: 'Supple lambskin leather bomber with ribbed cuffs and hem. Fully lined in silk.',
        price: 165000, // $1,650.00
        currency: 'USD',
        category: 'outerwear',
        sizes: [
            { name: 'S', available: true },
            { name: 'M', available: false },
            { name: 'L', available: true },
        ],
        images: [
            { url: PLACEHOLDER_IMAGES.jacket, alt: 'Leather Bomber Jacket', width: 800, height: 1000, isPrimary: true },
        ],
        inStock: true,
        createdAt: '2024-01-03',
    },
];

export function getProductById(id: string): Product | undefined {
    return products.find(p => p.id === id);
}

export function getProductsByCategory(category: Product['category']): Product[] {
    return products.filter(p => p.category === category);
}

export function formatPrice(cents: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    }).format(cents / 100);
}
