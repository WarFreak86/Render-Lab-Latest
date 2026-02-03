import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { ProductGrid } from '@/components/organisms/ProductGrid';
import { products, HERO_IMAGE } from '@/lib/data';

export default function HomePage(): React.JSX.Element {
  // Get 4 featured products
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={HERO_IMAGE}
            alt="Render-Lab clothing collection"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Crafted for the
              <br />
              <span className="text-neutral-300">Discerning</span>
            </h1>
            <p className="text-lg text-neutral-200 mb-8 max-w-md">
              Impeccably tailored garments that speak to a legacy of exceptional craftsmanship.
            </p>
            <Link href="/shop">
              <Button size="lg" className="bg-white text-neutral-900 hover:bg-neutral-100">
                Shop Collection
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900">
              Featured Pieces
            </h2>
            <Link
              href="/shop"
              className="text-neutral-600 hover:text-neutral-900 transition-colors flex items-center gap-1"
            >
              View All
              <ArrowRight size={18} />
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-16 lg:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
                A Legacy of Craftsmanship
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Every stitch tells a story. Our master tailors bring decades of experience
                to each garment, ensuring that every piece meets the highest standards of
                quality and elegance.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed">
                From the finest Italian wools to the softest Egyptian cottons,
                we source only the most exceptional materials for our discerning clientele.
              </p>
            </div>
            <div className="relative aspect-square bg-neutral-200 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80"
                alt="Tailoring craftsmanship"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Categories */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-10 text-center">
            Explore Collections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {[
              { name: 'Tops', href: '/shop?category=tops', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
              { name: 'Bottoms', href: '/shop?category=bottoms', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80' },
              { name: 'Outerwear', href: '/shop?category=outerwear', image: 'https://images.unsplash.com/photo-1544923246-77307dd628b0?w=600&q=80' },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative aspect-[3/4] overflow-hidden"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white tracking-wide">
                    {category.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
