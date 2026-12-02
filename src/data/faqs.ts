export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const faqs: FaqItem[] = [
  {
    category: "Product",
    question: "What is an NFC + QR review product?",
    answer:
      "It is a physical product that combines a programmed NFC chip with a printed QR code. Customers can either tap their NFC-enabled phone on the product or scan the QR code with their camera. Both actions open the same destination, typically your Google Review page.",
  },
  {
    category: "Product",
    question: "Do my customers need to install an app?",
    answer:
      "No. Modern Android phones and iPhones can read NFC tags natively, and any smartphone camera can scan a QR code. Your customers do not need to install anything.",
  },
  {
    category: "Product",
    question: "Will NFC work with every phone?",
    answer:
      "Most modern smartphones support NFC, but support varies by model and settings. The printed QR code acts as a universal fallback, so customers with older devices can still reach your review page.",
  },
  {
    category: "Customization",
    question: "What do you need to customize my product?",
    answer:
      "Your business name, business category, Google Review URL, logo (optional), preferred design template and any special instructions. You can preview the design on this website before adding it to your cart.",
  },
  {
    category: "Customization",
    question: "Is the online preview the final print design?",
    answer:
      "No. The live preview is a frontend demonstration only. TapBridge manually prepares the production artwork and shares it for approval before printing. Physical NFC programming is also completed manually by TapBridge.",
  },
  {
    category: "Customization",
    question: "Can I upload my own design?",
    answer:
      "Yes. The customization page lets you select a file from your device for frontend preview purposes. In this frontend-only version, files are not uploaded to a server. Final artwork is shared manually with TapBridge for production.",
  },
  {
    category: "Orders",
    question: "How do I place an order?",
    answer:
      "Choose a product, customize it, add it to your cart and proceed to guest checkout. After checkout, you will see UPI payment instructions and a locally generated order reference. This website is frontend-only, so orders are stored in your browser for demonstration.",
  },
  {
    category: "Orders",
    question: "Is my order confirmed after checkout?",
    answer:
      "Checkout generates a local demonstration reference only. A real business order is confirmed only after you contact TapBridge on WhatsApp and the team manually verifies your requirements and payment.",
  },
  {
    category: "Payments",
    question: "How do I pay?",
    answer:
      "This frontend demo displays a static UPI ID and QR code for payment instructions. Payments require manual verification by TapBridge. No payment gateway is integrated and no payment is automatically verified on this website.",
  },
  {
    category: "Shipping",
    question: "How long does delivery take?",
    answer:
      "Production timelines depend on customization and manual NFC programming. Estimated dispatch and delivery timelines are shared on the Shipping Policy page and confirmed manually by TapBridge on WhatsApp.",
  },
  {
    category: "Tracking",
    question: "Can I track my order live?",
    answer:
      "The Track Order page demonstrates how order tracking will work using locally stored demo orders. It does not show live courier tracking. Real shipment updates are shared manually by TapBridge after dispatch.",
  },
  {
    category: "Support",
    question: "How can I contact TapBridge?",
    answer:
      "Use the WhatsApp buttons across the website to start a prefilled chat with whatsapp, or use the contact form to prepare an email/WhatsApp enquiry.",
  },
];