'use client';

import { Size } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SizeSelectorProps {
    sizes: Size[];
    selectedSize: Size | null;
    onSelect: (size: Size) => void;
}

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps): React.JSX.Element {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-neutral-900">Size</span>
                <button className="text-sm text-neutral-500 underline hover:text-neutral-900 transition-colors">
                    Size Guide
                </button>
            </div>
            <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                    <button
                        key={size.name}
                        onClick={() => size.available && onSelect(size)}
                        disabled={!size.available}
                        className={cn(
                            'w-12 h-12 flex items-center justify-center text-sm font-medium border transition-all duration-200',
                            selectedSize?.name === size.name
                                ? 'bg-neutral-900 text-white border-neutral-900'
                                : size.available
                                    ? 'bg-white text-neutral-900 border-neutral-200 hover:border-neutral-900'
                                    : 'bg-neutral-50 text-neutral-300 border-neutral-100 cursor-not-allowed line-through'
                        )}
                    >
                        {size.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
