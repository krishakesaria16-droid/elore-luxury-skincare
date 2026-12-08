export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category:
    | 'Serums'
    | 'Moisturisers'
    | 'Cleansers'
    | 'Essences'
    | 'Eye Care'
    | 'Facial Oils';
  price: number;
  size: string;
  description: string;
  editorialNote: string;
  images: string[];
  ingredients: string[];
  keyActives: { name: string; role: string }[];
  benefits: string[];
  usage: string;
  skinTypes: string[];
  stockStatus: 'In Stock' | 'Limited Edition';
  collectionSlugs: string[];
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  image: string;
  productSlugs: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  coverImage: string;
  author: string;
  content: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
