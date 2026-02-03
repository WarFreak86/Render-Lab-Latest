'use client';

import { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';
import { CartDrawer } from '@/components/organisms/CartDrawer';

export function ClientLayout({ children }: { children: React.ReactNode }): React.JSX.Element {
    const [cartOpen, setCartOpen] = useState(false);

    return (
        <CartProvider>
            <Header onCartClick={() => setCartOpen(true)} />
            <main className="min-h-screen pt-16 lg:pt-20">
                {children}
            </main>
            <Footer />
            <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        </CartProvider>
    );
}
