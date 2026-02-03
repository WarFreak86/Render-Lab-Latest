'use client';

import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { CartItem as CartItemType } from '@/lib/types';
import { formatPrice } from '@/lib/data';
import { useCart } from '@/context/CartContext';

interface CartItemProps {
    item: CartItemType;
}

export function CartItem({ item }: CartItemProps): React.JSX.Element {
    const { updateQuantity, removeItem } = useCart();
    const primaryImage = item.product.images.find(img => img.isPrimary) || item.product.images[0];

    return (
        <div className="flex gap-4 py-4 border-b border-neutral-100 last:border-0">
            <div className="relative w-20 h-24 bg-neutral-100 flex-shrink-0">
                <Image
                    src={primaryImage.url}
                    alt={primaryImage.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-medium text-neutral-900 truncate">{item.product.name}</h4>
                        <p className="text-sm text-neutral-500">Size: {item.size.name}</p>
                    </div>
                    <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-neutral-400 hover:text-neutral-900 transition-colors"
                        aria-label="Remove item"
                    >
                        <X size={16} />
                    </button>
                </div>

                <div className="flex justify-between items-center mt-3">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center border border-neutral-200 hover:border-neutral-400 transition-colors"
                            aria-label="Decrease quantity"
                        >
                            <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center border border-neutral-200 hover:border-neutral-400 transition-colors"
                            aria-label="Increase quantity"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                    <p className="font-medium text-neutral-900">
                        {formatPrice(item.product.price * item.quantity, item.product.currency)}
                    </p>
                </div>
            </div>
        </div>
    );
}
