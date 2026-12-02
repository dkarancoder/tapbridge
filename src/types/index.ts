export interface PriceTier {
  quantity: number;
  price: number;
  label?: string;
  highlight?: boolean;
}

export interface ProductVariation {
  id: string;
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  description: string;
  startingPrice: number;
  priceNote?: string;
  isSamplePrice?: boolean;
  priceTiers: PriceTier[];
  images: string[];
  badge?: string;
  availability: "in_stock" | "made_to_order";
  features: string[];
  specifications: { label: string; value: string }[];
  variations?: ProductVariation[];
  category: "sticker" | "card" | "stand";
}

export interface CartCustomization {
  businessName?: string;
  businessCategory?: string;
  reviewUrl?: string;
  templateId?: string;
  logoDataUrl?: string;
  specialInstructions?: string;
  designFileName?: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  quantity: number;
  selectedVariations?: Record<string, string>;
  customization?: CartCustomization;
  unitPrice: number;
}

export interface CustomerDetails {
  name: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface DemoOrder {
  referenceId: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  orderNotes?: string;
  paymentScreenshotName?: string;
  paymentSubmittedAt?: string;
  status: "payment_pending" | "payment_submitted";
}

export interface DesignTemplate {
  id: string;
  name: string;
  description: string;
  background: string;
  foreground: string;
  accent: string;
  layout: "centered" | "split" | "minimal";
}