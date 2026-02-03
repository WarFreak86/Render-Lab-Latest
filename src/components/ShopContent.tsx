'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { FilterChip } from '@/components/molecules/FilterChip';
import { products } from '@/lib/data';
import { Product } from '@/lib/types';

type Category = Product['category'] | 'all';

const categories: { value: Category; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'tops', label: 'Tops' },
    { value: 'bottoms', label: 'Bottoms' },
    { value: 'outerwear', label: 'Outerwear' },
    { value: 'accessories', label: 'Accessories' },
];

export function ShopContent(): React.JSX.Element {
    const searchParams = useSearchParams();
    const [selectedCategory, setSelectedCategory] = useState<Category>('all');

    // Sync with URL params on mount/change
    useEffect(() => {
        const categoryParam = searchParams.get('category') as Category;
        if (categoryParam && categories.some(c => c.value === categoryParam)) {
            setSelectedCategory(categoryParam);
        }
    }, [searchParams]);

    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'all') return products;
        return products.filter(p => p.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <div className="py-8 lg:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8 lg:mb-12">
                    <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-2">
                        Shop
                    </h1>
                    <p className="text-neutral-600">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-8 lg:mb-10">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <FilterChip
                                key={cat.value}
                                label={cat.label}
                                active={selectedCategory === cat.value}
                                onClick={() => setSelectedCategory(cat.value)}
                            />
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <ProductGrid products={filteredProducts} />
                ) : (
                    <div className="text-center py-16">
                        <p className="text-neutral-500 text-lg">No products found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
