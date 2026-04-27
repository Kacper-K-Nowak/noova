import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Product, CarouselItem } from '@/types/Product';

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
    imageUrl: '',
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
    gallery: ['', '', '', '']
  },
  {
    id: 2,
    name: '4x4 Grid Ceiling System',
    category: 'Grid Systems',
    description: 'For large commercial spaces',
    longDescription:
      'The 4×4 Grid Ceiling System transforms large commercial environments with a breathtaking 16-panel array that mimics a vast open skylight. Each panel synchronizes seamlessly, creating a unified sky canvas that responds to time-of-day presets. Ideal for hotel lobbies, shopping centers, and corporate atriums.',
    rating: 5,
    imageUrl: '',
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
    gallery: ['', '', '']
  },
  {
    id: 3,
    name: 'Linear 1x4 2x2 Office System',
    category: 'Office Systems',
    description: 'Linear design with natural shadows',
    longDescription:
      'Designed specifically for modern office ceilings, the Linear 1×4 / 2×2 Office System integrates into standard grid ceilings with zero structural modification. Its linear profile casts natural-looking shadows and provides glare-free illumination that reduces eye fatigue during extended screen work. Supports circadian rhythm lighting schedules out of the box.',
    rating: 5,
    imageUrl: '',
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
    gallery: ['', '', '']
  },
  {
    id: 4,
    name: 'Biophilic 2x4 2x3 System',
    category: 'Biophilic',
    description: 'Skylight with green wall integration',
    longDescription:
      'The Biophilic 2×4 / 2×3 System pairs our sky simulation panels with integrated vertical garden frames, creating a stunning indoor nature experience. The sky panels illuminate the living wall below with daylight-spectrum lighting, promoting real plant growth while delivering the psychological benefits of biophilic design. Perfect for wellness centers, hospitality, and progressive workplaces.',
    rating: 5,
    imageUrl: '',
    featured: false,
    price: '$8,700',
    specs: [
      { label: 'Sky Area', value: '240 × 180 cm' },
      { label: 'Green Wall', value: '120 × 180 cm' },
      { label: 'Power', value: '320W' },
      { label: 'Color Temp', value: '4000K–6500K' },
      { label: 'PAR Value', value: '120 µmol/m²/s' },
      { label: 'Irrigation', value: 'Auto-drip included' },
      { label: 'Control', value: 'Wi-Fi / App' },
      { label: 'Warranty', value: '3 years (panels) / 1 year (green wall)' }
    ],
    gallery: ['', '', '']
  },
  {
    id: 5,
    name: 'Biophilic Warm Ambient Panel',
    category: 'Biophilic',
    description: 'Warm ambient ceiling lighting',
    longDescription:
      'The Warm Ambient Panel brings a golden-hour glow to any interior, simulating the warmth of a sunset sky. With its organic, petal-like diffuser shape, this panel doubles as a statement art piece. Tunable from a warm 2700K all the way to daylight 5000K, it adapts to any mood or occasion.',
    rating: 5,
    imageUrl: '',
    featured: false,
    price: '$3,950',
    specs: [
      { label: 'Dimensions', value: '90 × 90 cm' },
      { label: 'Power', value: '65W' },
      { label: 'Color Temp', value: '2700K–5000K' },
      { label: 'CRI', value: '98+' },
      { label: 'Shape', value: 'Organic / Petal' },
      { label: 'Weight', value: '5.2 kg' },
      { label: 'Control', value: 'Remote / App' },
      { label: 'Warranty', value: '5 years' }
    ],
    gallery: ['', '', '']
  }
];

const MOCK_CAROUSEL: CarouselItem[] = [
  {
    id: 1,
    title: 'Noova Wellness Lifestyle',
    subtitle: 'Noova Nano Banan Diffuser and Headphones Set',
    description: 'Set our nanosolution or sioces set with a curated experience.',
    imageUrl: ''
  },
  {
    id: 2,
    title: 'Noova Home Collection',
    subtitle: 'Smart Lighting Controller',
    description: 'Control your skylight panels from anywhere with our smart hub.',
    imageUrl: ''
  },
  {
    id: 3,
    title: 'Noova Accessories',
    subtitle: 'Premium Mounting Kit',
    description: 'Professional-grade mounting solutions for every ceiling type.',
    imageUrl: ''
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
