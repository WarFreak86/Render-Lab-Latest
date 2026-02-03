// Product and Cart type definitions

export interface ProductImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  isPrimary: boolean;
}

export interface Size {
  name: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  available: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in cents
  currency: string;
  category: 'tops' | 'bottoms' | 'outerwear' | 'accessories';
  sizes: Size[];
  images: ProductImage[];
  inStock: boolean;
  createdAt: string;
}

export interface CartItem {
  id: string;
  product: Product;
  size: Size;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}
