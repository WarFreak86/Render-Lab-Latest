'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Lock, CreditCard } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/data';

export default function CheckoutPage(): React.JSX.Element {
    const { items, total, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'United States',
    });

    const shipping = total >= 50000 ? 0 : 2500; // Free shipping over $500
    const tax = Math.round(total * 0.08); // 8% tax
    const grandTotal = total + shipping + tax;

    const handleSubmit = async (e: React.FormEvent): Promise<void> => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        clearCart();
        window.location.href = '/checkout/success';
    };

    if (items.length === 0) {
        return (
            <div className="py-16 lg:py-24">
                <div className="max-w-2xl mx-auto px-4 text-center">
                    <h1 className="text-2xl font-bold text-neutral-900 mb-4">Your cart is empty</h1>
                    <p className="text-neutral-600 mb-8">Add some items to your cart to proceed with checkout.</p>
                    <Link href="/shop">
                        <Button>Continue Shopping</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="py-8 lg:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back link */}
                <Link
                    href="/shop"
                    className="inline-flex items-center text-neutral-600 hover:text-neutral-900 transition-colors mb-8"
                >
                    <ArrowLeft size={18} className="mr-2" />
                    Continue Shopping
                </Link>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Form */}
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-8">
                            Checkout
                        </h1>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Contact */}
                            <div>
                                <h2 className="text-lg font-medium text-neutral-900 mb-4">Contact</h2>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-900 focus:ring-0 outline-none transition-colors"
                                />
                            </div>

                            {/* Shipping */}
                            <div>
                                <h2 className="text-lg font-medium text-neutral-900 mb-4">Shipping Address</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="First name"
                                        required
                                        value={formData.firstName}
                                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                        className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-900 focus:ring-0 outline-none transition-colors"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Last name"
                                        required
                                        value={formData.lastName}
                                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                        className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-900 focus:ring-0 outline-none transition-colors"
                                    />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Address"
                                    required
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-900 focus:ring-0 outline-none transition-colors mt-4"
                                />
                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <input
                                        type="text"
                                        placeholder="City"
                                        required
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-900 focus:ring-0 outline-none transition-colors"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Postal code"
                                        required
                                        value={formData.postalCode}
                                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                                        className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-900 focus:ring-0 outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Payment placeholder */}
                            <div>
                                <h2 className="text-lg font-medium text-neutral-900 mb-4">Payment</h2>
                                <div className="border border-neutral-200 p-6 bg-neutral-50">
                                    <div className="flex items-center gap-3 mb-4">
                                        <CreditCard size={24} className="text-neutral-400" />
                                        <span className="text-neutral-600">Stripe Payment Element</span>
                                    </div>
                                    <p className="text-sm text-neutral-500">
                                        In production, the Stripe Payment Element would be integrated here.
                                        For demo purposes, clicking &quot;Complete Order&quot; will simulate a successful payment.
                                    </p>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="w-full"
                                disabled={isProcessing}
                            >
                                {isProcessing ? (
                                    'Processing...'
                                ) : (
                                    <>
                                        <Lock size={18} className="mr-2" />
                                        Complete Order — {formatPrice(grandTotal)}
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:pl-8 lg:border-l border-neutral-100">
                        <h2 className="text-lg font-medium text-neutral-900 mb-6">Order Summary</h2>

                        {/* Items */}
                        <div className="space-y-4 mb-6">
                            {items.map((item) => {
                                const primaryImage = item.product.images.find(img => img.isPrimary) || item.product.images[0];
                                return (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative w-20 h-24 bg-neutral-100 flex-shrink-0">
                                            <Image
                                                src={primaryImage.url}
                                                alt={primaryImage.alt}
                                                fill
                                                sizes="80px"
                                                className="object-cover"
                                            />
                                            <span className="absolute -top-2 -right-2 w-5 h-5 bg-neutral-600 text-white text-xs rounded-full flex items-center justify-center">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-medium text-neutral-900 truncate">{item.product.name}</h3>
                                            <p className="text-sm text-neutral-500">Size: {item.size.name}</p>
                                            <p className="text-neutral-900 mt-1">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Totals */}
                        <div className="border-t border-neutral-100 pt-4 space-y-2">
                            <div className="flex justify-between text-neutral-600">
                                <span>Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between text-neutral-600">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                            </div>
                            <div className="flex justify-between text-neutral-600">
                                <span>Tax</span>
                                <span>{formatPrice(tax)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-medium text-neutral-900 pt-2 border-t border-neutral-100">
                                <span>Total</span>
                                <span>{formatPrice(grandTotal)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
