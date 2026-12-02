import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "prod_nfc_stickers",
    slug: "nfc-qr-stickers",
    name: "NFC + QR Stickers",
    tagline: "Tap. Scan. Review.",
    shortDescription:
      "Premium waterproof NFC + QR stickers that open your Google Review page with a single tap or scan.",
    description:
      "TapBridge NFC + QR Stickers combine a programmed NFC chip with a high-resolution printed QR code. Place them at your billing counter, on tables, packaging, or reception desks. Customers simply tap their phone or scan the QR code to reach your Google Review page — no app required.",
    startingPrice: 599,
    priceTiers: [
      { quantity: 1, price: 599 },
      { quantity: 5, price: 2799 },
      { quantity: 10, price: 5099, label: "MOST POPULAR", highlight: true },
    ],
    images: ["/images/nfc-stickers.jpg", "/images/nfc-stickers-alt.jpg"],
    badge: "BESTSELLER",
    availability: "in_stock",
    category: "sticker",
    features: [
      "Dual NFC tap + QR scan functionality",
      "Premium waterproof laminated finish",
      "Programmed with your Google Review link",
      "Strong adhesive for counters, glass and tables",
      "Works with NFC-enabled Android and iPhone",
      "No app required for your customers",
    ],
    specifications: [
      { label: "Material", value: "Premium vinyl with laminated finish" },
      { label: "NFC Chip", value: "NTAG series, manually programmed" },
      { label: "QR Code", value: "High-resolution printed + tested" },
      { label: "Adhesive", value: "Strong permanent adhesive" },
      { label: "Customization", value: "Business name, logo and template" },
    ],
    variations: [
      {
        id: "finish",
        name: "Finish",
        options: ["Matte Black", "Glossy Silver", "Transparent"],
      },
    ],
  },
  {
    id: "prod_nfc_cards",
    slug: "nfc-business-cards",
    name: "NFC Business Cards",
    tagline: "Your identity, one tap away.",
    shortDescription:
      "Premium NFC business cards with an optional QR print that share your profile or review link instantly.",
    description:
      "TapBridge NFC Business Cards make every introduction memorable. A slim NFC chip is embedded inside a premium card and programmed to open your Google Review page, website, or digital profile. Add a printed QR code for universal compatibility.",
    startingPrice: 1499,
    priceNote: "Configurable sample price — final pricing will be confirmed by TapBridge.",
    isSamplePrice: true,
    priceTiers: [
      { quantity: 1, price: 1499 },
      { quantity: 5, price: 6999 },
      { quantity: 10, price: 12999, label: "BEST VALUE", highlight: true },
    ],
    images: ["/images/nfc-card.jpg", "/images/nfc-card-alt.jpg"],
    badge: "PREMIUM",
    availability: "made_to_order",
    category: "card",
    features: [
      "Embedded NFC chip with custom programming",
      "Premium matte card stock",
      "Optional printed QR code on the reverse",
      "Custom business name, logo and brand colours",
      "Share reviews, website or digital profile",
      "Made to order with manual quality check",
    ],
    specifications: [
      { label: "Material", value: "Premium PVC / matte card stock" },
      { label: "NFC Chip", value: "NTAG series, manually programmed" },
      { label: "Printing", value: "Full-colour custom design" },
      { label: "QR Code", value: "Optional, printed on reverse" },
      { label: "Customization", value: "Name, logo, template and destination" },
    ],
    variations: [
      {
        id: "material",
        name: "Material",
        options: ["Matte PVC", "Brushed Metal Finish", "Recycled Card"],
      },
    ],
  },
  {
    id: "prod_acrylic_stands",
    slug: "acrylic-nfc-review-stands",
    name: "Acrylic NFC Review Stands",
    tagline: "Countertop review collection, elevated.",
    shortDescription:
      "Elegant acrylic stands with NFC + QR that turn your counter into a effortless Google Review point.",
    description:
      "TapBridge Acrylic NFC Review Stands are designed for billing counters, reception desks, restaurant tables and salons. The premium clear acrylic body features your custom branding, an embedded NFC chip and a printed QR code — making it effortless for customers to leave a review.",
    startingPrice: 2499,
    priceNote: "Configurable sample price — final pricing will be confirmed by TapBridge.",
    isSamplePrice: true,
    priceTiers: [
      { quantity: 1, price: 2499 },
      { quantity: 2, price: 4699 },
      { quantity: 5, price: 10999, label: "MOST POPULAR", highlight: true },
    ],
    images: ["/images/acrylic-stand.jpg", "/images/acrylic-stand-alt.jpg"],
    badge: "NEW",
    availability: "made_to_order",
    category: "stand",
    features: [
      "Premium clear acrylic countertop stand",
      "Embedded NFC chip + printed QR code",
      "Custom business branding and template",
      "Stable weighted base for counters and tables",
      "Ideal for restaurants, salons, clinics and retail",
      "Manually programmed and quality checked",
    ],
    specifications: [
      { label: "Material", value: "Premium clear acrylic" },
      { label: "NFC Chip", value: "NTAG series, manually programmed" },
      { label: "QR Code", value: "High-resolution printed + tested" },
      { label: "Base", value: "Stable countertop base" },
      { label: "Customization", value: "Business name, logo and template" },
    ],
    variations: [
      {
        id: "size",
        name: "Size",
        options: ["Standard (4 inch)", "Large (6 inch)"],
      },
    ],
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getProductById = (id: string) =>
  products.find((p) => p.id === id);

export const getPriceForQuantity = (product: Product, quantity: number) => {
  const tier = product.priceTiers.find((t) => t.quantity === quantity);
  if (tier) return tier.price;
  const baseTier = product.priceTiers[0];
  return Math.round(baseTier.price * quantity);
};

export const getUnitPrice = (product: Product, quantity: number) => {
  const total = getPriceForQuantity(product, quantity);
  return Math.round(total / quantity);
};