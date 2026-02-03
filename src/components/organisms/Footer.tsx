import Link from 'next/link';

export function Footer(): React.JSX.Element {
    return (
        <footer className="bg-neutral-50 border-t border-neutral-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link href="/" className="text-2xl font-bold tracking-tight text-neutral-900">
                            RENDER-LAB
                        </Link>
                        <p className="mt-4 text-neutral-600 max-w-sm">
                            Crafting exceptional garments for the discerning individual.
                            Every piece tells a story of meticulous craftsmanship.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide mb-4">
                            Shop
                        </h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/shop" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/shop?category=tops" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Tops
                                </Link>
                            </li>
                            <li>
                                <Link href="/shop?category=bottoms" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Bottoms
                                </Link>
                            </li>
                            <li>
                                <Link href="/shop?category=outerwear" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Outerwear
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wide mb-4">
                            Support
                        </h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Size Guide
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Shipping
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                                    Returns
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-neutral-200 text-center text-sm text-neutral-500">
                    <p>&copy; {new Date().getFullYear()} Render-Lab. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
