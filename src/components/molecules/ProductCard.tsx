'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/data';
import { cn } from '@/lib/utils';

interface ProductCardProps {
    product: Product;
    className?: string;
}

export function ProductCard({ product, className }: ProductCardProps): React.JSX.Element {
    const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];

    return (
        <Link
            href={`/product/${product.id}`}
            className={cn('group block', className)}
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-4">
                <Image
                    src={primaryImage.url}
                    alt={primaryImage.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {!product.inStock && (
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                        <span className="text-neutral-600 font-medium tracking-wide uppercase text-sm">Sold Out</span>
                    </div>
                )}
            </div>
            <div className="space-y-1">
                <h3 className="font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors duration-200">
                    {product.name}
                </h3>
                <p className="text-neutral-600">{formatPrice(product.price, product.currency)}</p>
            </div>
        </Link>
    );
}
