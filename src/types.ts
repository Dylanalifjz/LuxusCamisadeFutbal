export type JerseySize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Kids XS' | 'Kids S' | 'Kids M' | 'Kids L';
export type JerseyBrand = 'Nike' | 'Adidas' | 'Puma' | 'Jordan';
export type JerseyGender = 'Men' | 'Women' | 'Kids' | 'Unisex';

export interface SizePrice {
  size: JerseySize;
  price: number; // Price in IDR
  stock: number;
}

export interface Jersey {
  id: string;
  country: string;
  code: string; // ISO 2 letter or flag emoji
  flagEmoji: string;
  brand: JerseyBrand;
  gender: JerseyGender;
  badge?: string; // e.g. "Recycled Materials", "Match Edition", "Stadium Edition"
  edition: string; // e.g. "Paris Saint-Germain 2026/27 Match Home" or "Home 2024/2025"
  subCategoryTitle?: string; // e.g. "Men's Nike Aero-FIT Football Authentic Shirt"
  confederation: 'CONMEBOL' | 'UEFA' | 'CAF' | 'AFC' | 'CONCACAF';
  imageUrl: string;
  description: string;
  sizePrices: Record<JerseySize, number>;
  sizes: JerseySize[];
  popularPlayer?: { name: string; number: number };
  material: string;
  isAuthentic: boolean;
}

export interface CookieFilterPreferences {
  essential: boolean; // always true
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  performanceCookies: boolean;
}

export interface CustomizationOption {
  playerName?: string;
  playerNumber?: string;
  sleevePatch?: string; // e.g. "World Cup 2026", "UEFA Nations League"
}

export interface CartItem {
  id: string; // Unique cart item ID (jerseyId + size + hash)
  jersey: Jersey;
  size: JerseySize;
  unitPrice: number;
  quantity: number;
  customization?: CustomizationOption;
}

export type OrderStatus = 'Pending' | 'Paid' | 'Processing' | 'Shipped' | 'Cancelled';

export interface ShippingInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  courier: string;
  courierCost: number;
  notes?: string;
}

export interface OrderItem {
  no: number;
  country: string;
  jerseyName: string;
  size: JerseySize;
  qty: number;
  unitPrice: number;
  subtotal: number;
  customization?: CustomizationOption;
}

export interface CancellationDetails {
  cancelledAt: string;
  reason: string;
  cancelledBy: 'Customer' | 'System';
  notes?: string;
}

export interface Order {
  id: string; // Order UUID like fae89ec5-45d0-46d6-946e-bf...
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  totalPrice: number;
  shippingInfo: ShippingInfo;
  paymentMethod: string;
  cancellation?: CancellationDetails;
}
