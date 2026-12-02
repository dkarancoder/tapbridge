import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  MessageSquareText,
  MousePointerClick,
  Nfc,
  Palette,
  QrCode,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Truck,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { products } from "../../data/products";
import { faqs } from "../../data/faqs";
import {
  Accordion,
  Badge,
  Button,
  Container,
  Reveal,
  SectionHeading,
} from "../../components/common";
import { ProductCard } from "../../components/products";
import { LogoMark } from "../../components/common/Logo";
import { formatINR } from "../../utils/format";
import {
  buildWhatsAppUrl,
  generalEnquiryMessage,
  WHATSAPP_DISPLAY,
} from "../../utils/whatsapp";

const steps = [
  {
    icon: Store,
    title: "Choose Your Product",
    text: "Pick NFC stickers, business cards or an acrylic review stand.",
  },
  {
    icon: MessageSquareText,
    title: "Submit Your Google Review Link",
    text: "Share the exact URL customers should open after tapping or scanning.",
  },
  {
    icon: Palette,
    title: "Customize Your Design",
    text: "Add your business name, logo and preferred design template.",
  },
  {
    icon: BadgeCheck,
    title: "Approve Your Design",
    text: "TapBridge prepares the production artwork manually for your approval.",
  },
  {
    icon: Truck,
    title: "Receive Your NFC + QR Product",
    text: "We program, quality-check and dispatch your finished product.",
  },
];

const reasons = [
  {
    icon: Nfc,
    title: "Dual NFC + QR",
    text: "Every product supports tap and scan, so no customer is left out.",
  },
  {
    icon: MousePointerClick,
    title: "No App Required",
    text: "Customers use their native camera or NFC — zero friction, zero installs.",
  },
  {
    icon: Palette,
    title: "Made for Your Brand",
    text: "Business name, logo and template options create a premium branded product.",
  },
  {
    icon: ShieldCheck,
    title: "Manually Programmed & Checked",
    text: "Each NFC chip is programmed and tested by TapBridge before dispatch.",
  },
  {
    icon: Star,
    title: "Built for Google Reviews",
    text: "Send customers straight to your review page while the experience is fresh.",
  },
  {
    icon: Smartphone,
    title: "Works Across Devices",
    text: "NFC for compatible phones and QR as a universal fallback for everyone else.",
  },
];

export default function HomePage() {
  useSeo(
    "TapBridge — Book Your NFC QR Code",
    "Book customized NFC + QR stickers, business cards and acrylic review stands that help your business collect Google Reviews. CONNECT. TAP. REVIEW.",
    "/"
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-backdrop pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-white/[0.035] blur-[120px]" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <LogoMark className="h-5 w-5" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-zinc-400">
                Connect. Tap. Review.
              </span>
            </div>
            <h1 className="text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              BOOK YOUR
              <span className="mt-2 block text-silver-gradient">NFC QR CODE</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Premium NFC + QR review products customized for your business.
              Customers tap or scan to open your Google Review page — no app, no
              friction, just better digital experiences.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/customize" size="lg">
                Book Your NFC QR Code
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/shop" variant="secondary" size="lg">
                Explore Products
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-zinc-500">
              {["No app required", "Custom branding", "Manual NFC programming"].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-zinc-300" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-white/[0.06] to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0e] shadow-2xl">
              <img
                src="/images/hero-collection.jpg"
                alt="TapBridge NFC stickers, business card and acrylic review stand"
                className="aspect-[4/3] w-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400">
                    The TapBridge Collection
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Stickers · Cards · Acrylic Stands
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
                  <Nfc className="h-5 w-5 text-white" />
                </span>
              </div>
            </div>
            <div className="absolute -left-4 top-8 hidden rounded-2xl border border-white/10 bg-[#101013]/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="flex items-center gap-2 text-xs font-medium text-white">
                <QrCode className="h-4 w-4 text-zinc-300" /> QR Scan Ready
              </p>
            </div>
            <div className="absolute -right-4 bottom-20 hidden rounded-2xl border border-white/10 bg-[#101013]/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="flex items-center gap-2 text-xs font-medium text-white">
                <Nfc className="h-4 w-4 text-zinc-300" /> NFC Tap Enabled
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Product showcase */}
      <section className="border-t border-white/5 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Product Collection"
              title="One tap away from your next review"
              description="Choose the format that fits your business. Every TapBridge product is customized, manually programmed and quality checked."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={index * 90}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="border-t border-white/5 bg-[#070708] py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="From your link to a finished product"
              description="A simple five-step process with manual design and production handled by TapBridge."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70}>
                <div className="surface surface-hover relative h-full rounded-2xl p-6">
                  <span className="absolute right-5 top-5 font-display text-3xl font-semibold text-white/[0.07]">
                    0{index + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <step.icon className="h-5 w-5 text-zinc-200" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Button to="/how-it-works" variant="secondary">
              Learn How NFC + QR Works
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Why TapBridge */}
      <section className="border-t border-white/5 py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-white/10">
                <img
                  src="/images/acrylic-stand-alt.jpg"
                  alt="Acrylic NFC review stand on a business counter"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover sm:aspect-square lg:aspect-[4/5]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Badge>Built for Indian businesses</Badge>
                  <p className="mt-4 text-2xl font-semibold leading-snug text-white">
                    Make every counter, table and handshake review-ready.
                  </p>
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Why TapBridge"
                  title="Better digital experiences, bridged to the physical world"
                  description="TapBridge combines thoughtful design, reliable NFC technology and universal QR access so your business can collect reviews without awkward links or manual follow-ups."
                />
              </Reveal>
              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                {reasons.map((reason, index) => (
                  <Reveal key={reason.title} delay={index * 60}>
                    <div className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                        <reason.icon className="h-4.5 w-4.5 text-zinc-200" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {reason.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                          {reason.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing overview */}
      <section className="border-t border-white/5 bg-[#070708] py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Pricing Overview"
              title="Transparent pricing for every format"
              description="NFC + QR Stickers have fixed quantity pricing. Business cards and acrylic stands are configurable — final pricing is confirmed after reviewing your requirements."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={index * 80}>
                <div className="surface flex h-full flex-col rounded-3xl p-7">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                    {product.isSamplePrice && <Badge>Sample</Badge>}
                  </div>
                  <p className="mt-2 text-sm text-zinc-500">{product.tagline}</p>
                  <div className="mt-6 flex-1 space-y-3">
                    {product.priceTiers.map((tier) => (
                      <div
                        key={tier.quantity}
                        className="flex items-center justify-between gap-2 border-b border-white/6 pb-3 text-sm"
                      >
                        <span className="flex flex-wrap items-center gap-2 text-zinc-400">
                          {tier.quantity} {tier.quantity === 1 ? "Piece" : "Pieces"}
                          {tier.label && (
                            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-amber-200">
                              {tier.label}
                            </span>
                          )}
                        </span>
                        <span className="font-semibold text-white">
                          {formatINR(tier.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                  {product.priceNote && (
                    <p className="mt-4 text-xs leading-relaxed text-zinc-600">
                      {product.priceNote}
                    </p>
                  )}
                  <Button
                    to={`/product/${product.slug}`}
                    variant="secondary"
                    fullWidth
                    className="mt-6"
                  >
                    View Details
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/5 py-20 sm:py-24">
        <Container className="max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions, clear answers"
              description="Everything you need to know about NFC + QR review products, customization and frontend demonstration ordering."
            />
          </Reveal>
          <Reveal className="mt-10">
            <Accordion items={faqs.slice(0, 6)} />
          </Reveal>
          <Reveal className="mt-8 text-center">
            <Button to="/faq" variant="ghost">
              View All FAQs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-white/5 pb-20 sm:pb-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent px-6 py-14 text-center sm:px-12 sm:py-16">
              <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Sparkles className="h-6 w-6 text-zinc-200" />
                </span>
                <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold text-white sm:text-4xl">
                  Ready to make your business review-ready?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
                  Customize your product online, then connect with TapBridge on
                  WhatsApp to confirm artwork, pricing and your order.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button to="/customize" size="lg">
                    Start Customizing
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    href={buildWhatsAppUrl(generalEnquiryMessage())}
                    external
                    variant="whatsapp"
                    size="lg"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    WhatsApp {WHATSAPP_DISPLAY}
                  </Button>
                </div>
                <p className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-600">
                  <ScanLine className="h-3.5 w-3.5" />
                  Frontend demo — orders are stored locally until confirmed with TapBridge.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
