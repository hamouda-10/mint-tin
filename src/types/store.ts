export type ProductCategory =
  | 'all'
  | 'pocket-tins'
  | 'bundles'
  | 'strips-jars'
  | 'special-editions';

export interface PackOption {
  id: 'single' | 'trio' | 'box6';
  label: string;
  units: number;
  discountPercent: number;
  note: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  priceEgp: number;
  compareAtEgp?: number;
  image: string;
  imageStyle: 'photo' | 'lid';
  accentBg: string;
  accentTone: string;
  piecesLabel: string;
  weightLabel: string;
  sugarFree: boolean;
  tag?: string;
  bestsellerRank: number;
  flavourIndex?: number;
  description: string;
  highlights: string[];
  ingredients: string;
  nutrition: {
    calories: string;
    sugar: string;
    xylitol: string;
    carbs: string;
  };
  allowPackTiers: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  imageStyle: 'photo' | 'lid';
  accentBg: string;
  packId: PackOption['id'];
  packLabel: string;
  unitPriceEgp: number;
  quantity: number;
}

export type PaymentMethodId =
  | 'cod'
  | 'vodafone-cash'
  | 'instapay'
  | 'fawry'
  | 'card';

export interface Governorate {
  id: string;
  name: string;
  shippingEgp: number;
  etaDays: string;
}

export interface ShippingDetails {
  fullName: string;
  phone: string;
  governorateId: string;
  city: string;
  address: string;
  notes: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotalEgp: number;
  discountEgp: number;
  shippingEgp: number;
  totalEgp: number;
  paymentMethod: PaymentMethodId;
  paymentLabel: string;
  paymentReference?: string;
  shipping: ShippingDetails;
  governorateName: string;
  etaDays: string;
  status: string;
}
