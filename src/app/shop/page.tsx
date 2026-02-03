import { Suspense } from 'react';
import { ShopContent } from '@/components/ShopContent';

// Loading fallback for the shop content
function ShopLoading(): React.JSX.Element {
    return (
        <div className="py-8 lg:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8 lg:mb-12">
                    <div className="h-10 w-32 bg-neutral-100 animate-pulse rounded" />
                    <div className="h-5 w-20 bg-neutral-100 animate-pulse rounded mt-2" />
                </div>
                <div className="flex flex-wrap gap-2 mb-8 lg:mb-10">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-10 w-24 bg-neutral-100 animate-pulse rounded" />
                    ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="space-y-4">
                            <div className="aspect-[3/4] bg-neutral-100 animate-pulse rounded" />
                            <div className="h-5 w-3/4 bg-neutral-100 animate-pulse rounded" />
                            <div className="h-4 w-1/4 bg-neutral-100 animate-pulse rounded" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function ShopPage(): React.JSX.Element {
    return (
        <Suspense fallback={<ShopLoading />}>
            <ShopContent />
        </Suspense>
    );
}
