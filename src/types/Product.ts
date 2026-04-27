export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  rating: number;
  imageUrl: string;
  featured: boolean;
  price: string;
  specs: ProductSpec[];
  gallery: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface CarouselItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
}
