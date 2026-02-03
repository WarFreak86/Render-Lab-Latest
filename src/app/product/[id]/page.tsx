'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { SizeSelector } from '@/components/molecules/SizeSelector';
import { getProductById, formatPrice, products } from '@/lib/data';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { useCart } from '@/context/CartContext';
import { Size } from '@/lib/types';
import { notFound } from 'next/navigation';

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps): React.JSX.Element {
    const { id } = use(params);
    const product = getProductById(id);
    const { addItem } = useCart();
    const [selectedSize, setSelectedSize] = useState<Size | null>(null);
    const [addedToCart, setAddedToCart] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    if (!product) {
        notFound();
    }

    const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];

    // Get related products (same category, excluding current)
    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const handleAddToCart = (): void => {
        if (selectedSize) {
            addItem(product, selectedSize);
            setAddedToCart(true);
            setTimeout(() => setAddedToCart(false), 2000);
        }
    };

    return (
        <div className="py-8 lg:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back link */}
                <Link
                    href="/shop"
                    className="inline-flex items-center text-neutral-600 hover:text-neutral-900 transition-colors mb-8"
                >
                    <ArrowLeft size={18} className="mr-2" />
                    Back to Shop
                </Link>

                {/* Product Content */}
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
                    {/* Image */}
                    <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden group">
                        <Image
                            src={primaryImage.url}
                            alt={primaryImage.alt}
                            fill
                            priority
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className={`object-cover transition-all duration-500 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                                } group-hover:scale-105`}
                            onLoad={() => setImageLoaded(true)}
                        />
                    </div>

                    {/* Details */}
                    <div className="lg:py-8">
                        <div className="sticky top-24">
                            <span className="text-sm text-neutral-500 uppercase tracking-wide mb-2 block">
                                {product.category}
                            </span>
                            <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
                                {product.name}
                            </h1>
                            <p className="text-2xl text-neutral-900 mb-6">
                                {formatPrice(product.price, product.currency)}
                            </p>
                            <p className="text-neutral-600 leading-relaxed mb-8">
                                {product.description}
                            </p>

                            {/* Size Selector */}
                            <div className="mb-8">
                                <SizeSelector
                                    sizes={product.sizes}
                                    selectedSize={selectedSize}
                                    onSelect={setSelectedSize}
                                />
                            </div>

                            {/* Add to Cart */}
                            <Button
                                size="lg"
                                className="w-full"
                                onClick={handleAddToCart}
                                disabled={!selectedSize || !product.inStock || addedToCart}
                            >
                                {addedToCart ? (
                                    <>
                                        <Check size={20} className="mr-2" />
                                        Added to Cart
                                    </>
                                ) : !product.inStock ? (
                                    'Sold Out'
                                ) : (
                                    'Add to Cart'
                                )}
                            </Button>

                            {!selectedSize && product.inStock && (
                                <p className="text-sm text-neutral-500 text-center mt-3">
                                    Please select a size
                                </p>
                            )}

                            {/* Product details */}
                            <div className="mt-10 pt-8 border-t border-neutral-100">
                                <h3 className="font-medium text-neutral-900 mb-4">Details</h3>
                                <ul className="space-y-2 text-neutral-600 text-sm">
                                    <li>• Premium materials sourced from Italy and Japan</li>
                                    <li>• Hand-finished by master craftsmen</li>
                                    <li>• Complimentary alterations included</li>
                                    <li>• Free shipping on orders over $500</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="mt-16 lg:mt-24 pt-16 border-t border-neutral-100">
                        <h2 className="text-2xl font-bold text-neutral-900 mb-8">
                            You May Also Like
                        </h2>
                        <ProductGrid products={relatedProducts} />
                    </section>
                )}
            </div>
        </div>
    );
}
