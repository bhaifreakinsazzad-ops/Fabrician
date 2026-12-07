export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface ProductSwatch {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  collectionId: string;
  collectionTitle: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  isNew?: boolean;
  description: string;
  composition: string;
  care: string;
  sizes: string[];
  swatches: ProductSwatch[];
  images: string[];
  tags: string[];
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  heroImage: string;
}

export interface CartItem {
  key: string;
  productId: string;
  handle: string;
  title: string;
  size: string;
  colorName: string;
  colorHex: string;
  price: number;
  image: string;
  quantity: number;
}

export type RouteView =
  | { page: 'home' }
  | { page: 'collections' }
  | { page: 'collection'; handle: string }
  | { page: 'product'; handle: string }
  | { page: 'cart' }
  | { page: 'search'; query: string }
  | { page: 'contact' };
