
import { Product, Category } from './types';

export const CATEGORIES: Category[] = ['Electronics', 'Apparel', 'Home', 'Beauty', 'Wellness'];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aura Wireless Headphones',
    description: 'Noise-canceling over-ear headphones with superior bass and crystal clear highs.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphones/600/600',
    rating: 4.8,
    featured: true,
    reviews: [
      { id: 'r1', user: 'Alice Smith', rating: 5, comment: 'Best headphones I have ever owned!', date: '2023-10-12' }
    ]
  },
  {
    id: '2',
    name: 'Nordic Minimalist Watch',
    description: 'A timeless timepiece featuring a brushed stainless steel case and genuine leather strap.',
    price: 185.00,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/watch/600/600',
    rating: 4.5,
    featured: true,
    reviews: []
  },
  {
    id: '3',
    name: 'Smart Ember Coffee Mug',
    description: 'Keep your drink at the perfect temperature for hours with this app-controlled smart mug.',
    price: 129.50,
    category: 'Home',
    image: 'https://picsum.photos/seed/mug/600/600',
    rating: 4.2,
    reviews: []
  },
  {
    id: '4',
    name: 'Zen Silk Face Cream',
    description: 'Hydrating face cream with organic botanicals for a glowing, youthful complexion.',
    price: 75.00,
    category: 'Beauty',
    image: 'https://picsum.photos/seed/cream/600/600',
    rating: 4.9,
    reviews: []
  },
  {
    id: '5',
    name: 'UltraLite Running Shoes',
    description: 'Engineered for speed and comfort, these shoes provide maximum cushioning and support.',
    price: 140.00,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/shoes/600/600',
    rating: 4.7,
    reviews: []
  },
  {
    id: '6',
    name: 'Portable Solar Power Bank',
    description: 'Charge your devices anywhere with this rugged, waterproof solar power bank.',
    price: 89.00,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/powerbank/600/600',
    rating: 4.4,
    reviews: []
  }
];
