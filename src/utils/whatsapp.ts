export const WHATSAPP_NUMBER = "917880112049";
export const WHATSAPP_DISPLAY = 'Chat on WhatsApp';
export const UPI_ID = "7441129565@mbk";
export const CONTACT_EMAIL = "hello@tapbridge.example";

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const generalEnquiryMessage = () =>
  "Hello TapBridge! I would like to know more about your NFC + QR review products.";

export const productEnquiryMessage = (productName: string, quantity?: number) =>
  `Hello TapBridge! I am interested in the ${productName}${
    quantity ? ` (Quantity: ${quantity})` : ""
  }. Please share pricing and customization details.`;

export const customizationEnquiryMessage = (details: {
  productName?: string;
  businessName?: string;
  reviewUrl?: string;
  templateName?: string;
}) =>
  [
    "Hello TapBridge! I would like to discuss a customization.",
    details.productName ? `Product: ${details.productName}` : "",
    details.businessName ? `Business: ${details.businessName}` : "",
    details.templateName ? `Template: ${details.templateName}` : "",
    details.reviewUrl ? `Review URL: ${details.reviewUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n");

export const orderEnquiryMessage = (referenceId?: string) =>
  `Hello TapBridge! I have a question about my demonstration order${
    referenceId ? ` (Ref: ${referenceId})` : ""
  }.`;

export const paymentEnquiryMessage = (referenceId?: string, amount?: string) =>
  `Hello TapBridge! I have a payment enquiry${
    referenceId ? ` for order ${referenceId}` : ""
  }${amount ? ` (Amount: ${amount})` : ""}. I understand payment requires manual verification.`;

export const designApprovalEnquiryMessage = (referenceId?: string) =>
  `Hello TapBridge! I would like to discuss design approval${
    referenceId ? ` for order ${referenceId}` : ""
  }. Please share the production artwork.`;