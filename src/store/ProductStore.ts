import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Product, CarouselItem } from '@/types/Product';
import d30img1 from '@/assets/D-300600/1.png';
import d30img2 from '@/assets/D-300600/2.png';
import d30img3 from '@/assets/D-300600/3.jpg';
import d30img4 from '@/assets/D-300600/4.png';

import l14img1 from '@/assets/L-1401150/1.webp';
import l14img2 from '@/assets/L-1401150/2.png';
import l14img3 from '@/assets/L-1401150/3.png';
import l14img4 from '@/assets/L-1401150/4.png';

import py3img1 from '@/assets/P-Y300600/1.png';
import py3img2 from '@/assets/P-Y300600/2.png';
import py3img3 from '@/assets/P-Y300600/3.png';

// Mock data simulating DB response — replace with real API call later
const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Single Rectangular Sky-Panel',
    category: 'Entry-level flagship model',
    description: 'Simulation of a clear blue sky',
    longDescription:
      'The Single Rectangular Sky-Panel is our entry-level flagship, designed to bring the beauty of a clear blue sky into any indoor environment. Using advanced LED technology with tunable color temperature and Rayleigh scattering simulation, this panel creates a stunningly realistic impression of infinite depth and natural daylight. Perfect for offices, clinics, and residential spaces where natural light is limited.',
    rating: 5,
    imageUrl: d30img1,
    featured: true,
    price: '$2,490',
    specs: [
      { label: 'Dimensions', value: '120 × 60 cm' },
      { label: 'Power', value: '95W' },
      { label: 'Color Temp', value: '4000K–6500K' },
      { label: 'CRI', value: '97+' },
      { label: 'Depth', value: '12 cm' },
      { label: 'Weight', value: '8.5 kg' },
      { label: 'Lifespan', value: '50,000 hrs' },
      { label: 'Warranty', value: '5 years' }
    ],
    gallery: [d30img1, d30img2, d30img3, d30img4]
  },
  {
    id: 2,
    name: '4x4 Grid Ceiling System',
    category: 'Grid Systems',
    description: 'For large commercial spaces',
    longDescription:
      'The 4×4 Grid Ceiling System transforms large commercial environments with a breathtaking 16-panel array that mimics a vast open skylight. Each panel synchronizes seamlessly, creating a unified sky canvas that responds to time-of-day presets. Ideal for hotel lobbies, shopping centers, and corporate atriums.',
    rating: 5,
    imageUrl: l14img1,
    featured: false,
    price: '$18,900',
    specs: [
      { label: 'Total Area', value: '240 × 240 cm' },
      { label: 'Panels', value: '16 (60 × 60 cm each)' },
      { label: 'Power', value: '1,200W total' },
      { label: 'Color Temp', value: '3500K–6500K' },
      { label: 'CRI', value: '97+' },
      { label: 'Weight', value: '68 kg (system)' },
      { label: 'Control', value: 'DMX / Wi-Fi / App' },
      { label: 'Warranty', value: '5 years' }
    ],
    gallery: [l14img1, l14img2, l14img3, l14img4]
  },
  {
    id: 3,
    name: 'Linear 1x4 2x2 Office System',
    category: 'Office Systems',
    description: 'Linear design with natural shadows',
    longDescription:
      'Designed specifically for modern office ceilings, the Linear 1×4 / 2×2 Office System integrates into standard grid ceilings with zero structural modification. Its linear profile casts natural-looking shadows and provides glare-free illumination that reduces eye fatigue during extended screen work. Supports circadian rhythm lighting schedules out of the box.',
    rating: 5,
    imageUrl: py3img1,
    featured: false,
    price: '$3,200',
    specs: [
      { label: 'Dimensions', value: '120 × 30 cm / 60 × 60 cm' },
      { label: 'Power', value: '72W' },
      { label: 'Color Temp', value: '3500K–5700K' },
      { label: 'CRI', value: '95+' },
      { label: 'UGR', value: '< 16' },
      { label: 'Ceiling Type', value: 'Standard T-grid' },
      { label: 'Control', value: 'DALI / Bluetooth' },
      { label: 'Warranty', value: '5 years' }
    ],
    gallery: [py3img1, py3img2, py3img3]
  }
];

const MOCK_CAROUSEL: CarouselItem[] = [
  {
    id: 1,
    title: 'Noova Wellness Lifestyle',
    subtitle: 'Noova Nano Banan Diffuser and Headphones Set',
    description: 'Set our nanosolution or sioces set with a curated experience.',
    imageUrl: py3img2
  },
  {
    id: 2,
    title: 'Noova Home Collection',
    subtitle: 'Smart Lighting Controller',
    description: 'Control your skylight panels from anywhere with our smart hub.',
    imageUrl: l14img3
  },
  {
    id: 3,
    title: 'Noova Accessories',
    subtitle: 'Premium Mounting Kit',
    description: 'Professional-grade mounting solutions for every ceiling type.',
    imageUrl: d30img3
  }
];

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([]);
  const carouselItems = ref<CarouselItem[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchProducts(): Promise<void> {
    loading.value = true;
    error.value = null;
    try {
      // TODO: Replace with real API call
      // const data = await fetchGetData<Product[]>('/api/products');
      await new Promise((resolve) => setTimeout(resolve, 400));
      products.value = MOCK_PRODUCTS;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load products';
    } finally {
      loading.value = false;
    }
  }

  async function fetchCarouselItems(): Promise<void> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 200));
      carouselItems.value = MOCK_CAROUSEL;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load carousel items';
    }
  }

  async function fetchProductById(id: number): Promise<Product | undefined> {
    // If products already loaded, return from cache
    if (products.value.length) {
      return products.value.find((p) => p.id === id);
    }
    // Otherwise fetch first
    await fetchProducts();
    return products.value.find((p) => p.id === id);
  }

  const productsByCategory = computed(() => {
    const map = new Map<string, Product[]>();
    for (const p of products.value) {
      const list = map.get(p.category) ?? [];
      list.push(p);
      map.set(p.category, list);
    }
    return map;
  });

  return { products, carouselItems, loading, error, productsByCategory, fetchProducts, fetchCarouselItems, fetchProductById };
});
