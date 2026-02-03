'use client';

import Link from 'next/link';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

interface HeaderProps {
    onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps): React.JSX.Element {
    const { itemCount } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/shop', label: 'Shop' },
        { href: '/shop?category=tops', label: 'Tops' },
        { href: '/shop?category=bottoms', label: 'Bottoms' },
        { href: '/shop?category=outerwear', label: 'Outerwear' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Mobile menu button */}
                    <button
                        className="lg:hidden p-2 -ml-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Logo */}
                    <Link href="/" className="text-xl lg:text-2xl font-bold tracking-tight text-neutral-900">
                        RENDER-LAB
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors duration-200"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Cart */}
                    <button
                        onClick={onCartClick}
                        className="relative p-2 -mr-2 lg:mr-0"
                        aria-label="Open cart"
                    >
                        <ShoppingBag size={24} className="text-neutral-900" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-neutral-900 text-white text-xs font-medium rounded-full">
                                {itemCount > 9 ? '9+' : itemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div
                className={cn(
                    'lg:hidden absolute top-full left-0 right-0 bg-white border-b border-neutral-100 transition-all duration-300 ease-out overflow-hidden',
                    mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                )}
            >
                <nav className="flex flex-col py-4 px-4 space-y-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="py-3 text-base font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
