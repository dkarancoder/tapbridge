import { useSeo } from "../../hooks/useSeo";
import { products } from "../../data/products";
import {
  Breadcrumbs,
  Button,
  Container,
  PageHero,
  Reveal,
} from "../../components/common";
import { ProductCard } from "../../components/products";
import { MessageSquareText, ShieldCheck, Truck } from "lucide-react";
import { buildWhatsAppUrl, generalEnquiryMessage } from "../../utils/whatsapp";

export default function ShopPage() {
  useSeo(
    "Shop NFC + QR Products",
    "Explore TapBridge NFC + QR stickers, NFC business cards and acrylic NFC review stands with transparent quantity pricing.",
    "/shop"
  );

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="NFC + QR products, built for your business"
        description="Choose a product, customize it with your branding and review link, and add it to your cart. Every product is manually programmed and quality checked by TapBridge."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Shop" }]} />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="grid gap-5 rounded-3xl border border-white/8 bg-white/[0.02] p-6 sm:grid-cols-3 sm:p-8">
            {[
              {
                icon: ShieldCheck,
                title: "Manual quality check",
                text: "Each NFC chip and QR code is tested before dispatch.",
              },
              {
                icon: Truck,
                title: "Delivery across India",
                text: "Delivery charges are calculated in your cart and checkout.",
              },
              {
                icon: MessageSquareText,
                title: "Need help choosing?",
                text: "Chat with TapBridge for product and customization guidance.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <item.icon className="h-4.5 w-4.5 text-zinc-200" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <Button
            href={buildWhatsAppUrl(generalEnquiryMessage())}
            external
            variant="whatsapp"
          >
            <MessageSquareText className="h-4 w-4" />
            Ask a Product Question
          </Button>
        </Reveal>
      </Container>
    </>
  );
}
