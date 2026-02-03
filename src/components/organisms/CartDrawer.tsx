'use client';

import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CartItem } from '@/components/molecules/CartItem';
import { Button } from '@/components/atoms/Button';
import { formatPrice } from '@/lib/data';
import { cn } from '@/lib/utils';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps): React.JSX.Element {
    const { items, total, itemCount } = useCart();

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    'fixed inset-0 bg-black/40 z-50 transition-opacity duration-300',
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                )}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={cn(
                    'fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col transition-transform duration-300 ease-out',
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
                    <h2 className="text-lg font-medium text-neutral-900">
                        Cart ({itemCount})
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 -mr-2 text-neutral-400 hover:text-neutral-900 transition-colors"
                        aria-label="Close cart"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <p className="text-neutral-500 mb-4">Your cart is empty</p>
                            <Button variant="outline" onClick={onClose}>
                                Continue Shopping
                            </Button>
                        </div>
                    ) : (
                        <div className="py-2">
                            {items.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="px-6 py-4 border-t border-neutral-100 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-neutral-600">Subtotal</span>
                            <span className="text-lg font-medium text-neutral-900">
                                {formatPrice(total)}
                            </span>
                        </div>
                        <p className="text-sm text-neutral-500">
                            Shipping and taxes calculated at checkout.
                        </p>
                        <Link href="/checkout" onClick={onClose}>
                            <Button className="w-full" size="lg">
                                Checkout
                                <ArrowRight size={18} className="ml-2" />
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
