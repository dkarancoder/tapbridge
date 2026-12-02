import {
  ArrowRight,
  BadgeCheck,
  Cpu,
  MessageSquareText,
  Nfc,
  Palette,
  Printer,
  QrCode,
  ScanLine,
  Settings2,
  Smartphone,
  Star,
  Store,
  Truck,
  Wifi,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import {
  Breadcrumbs,
  Button,
  Container,
  PageHero,
  Reveal,
  SectionHeading,
} from "../../components/common";
import { buildWhatsAppUrl, generalEnquiryMessage } from "../../utils/whatsapp";

const nfcSteps = [
  {
    icon: Nfc,
    title: "The NFC chip is programmed",
    text: "TapBridge manually writes your chosen destination — usually your Google Review URL — to the NFC chip inside your product.",
  },
  {
    icon: Smartphone,
    title: "Customer taps their phone",
    text: "An NFC-enabled phone is held near the product. No app or pairing is required on supported devices.",
  },
  {
    icon: Wifi,
    title: "The review page opens",
    text: "The phone reads the chip and opens your review link in the browser, ready for the customer to write a review.",
  },
];

const qrSteps = [
  {
    icon: QrCode,
    title: "A real QR is printed",
    text: "A high-resolution QR code is generated from your supplied URL and printed on the product alongside the NFC chip.",
  },
  {
    icon: ScanLine,
    title: "Customer scans with camera",
    text: "Any smartphone camera can scan the QR code — a universal fallback for devices without NFC or with NFC disabled.",
  },
  {
    icon: Star,
    title: "Same destination, zero friction",
    text: "The QR opens the same review page as the NFC tap, so every customer gets the same simple experience.",
  },
];

const productionSteps = [
  {
    icon: Store,
    title: "Choose your product",
    text: "Select stickers, business cards or an acrylic review stand in the format that suits your counter, table or team.",
  },
  {
    icon: MessageSquareText,
    title: "Submit your review link",
    text: "Share your Google Review URL and business details through the customization page or WhatsApp.",
  },
  {
    icon: Palette,
    title: "Customize the design",
    text: "Add your business name, logo and template. The live preview shows the concept instantly in your browser.",
  },
  {
    icon: BadgeCheck,
    title: "Approve production artwork",
    text: "TapBridge manually prepares print-ready artwork and shares it with you for approval before production.",
  },
  {
    icon: Settings2,
    title: "Manual NFC programming",
    text: "Each physical NFC chip is programmed by hand with your approved destination and tested before dispatch.",
  },
  {
    icon: Printer,
    title: "Print, check and dispatch",
    text: "Your product is printed, assembled, quality checked and shipped. Tracking is shared manually after dispatch.",
  },
];

export default function HowItWorksPage() {
  useSeo(
    "How NFC + QR Review Products Work",
    "Learn how TapBridge NFC and QR products work together, how customers tap or scan to leave Google Reviews, and how manual customization and production work.",
    "/how-it-works"
  );

  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="Two technologies. One effortless review."
        description="TapBridge products combine NFC and QR so customers can reach your Google Review page with a tap or a scan. Here is the technology and the process behind every product."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/customize">
            Customize Your Product
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button to="/shop" variant="secondary">
            Explore Products
          </Button>
        </div>
      </PageHero>

      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[{ label: "Home", to: "/" }, { label: "How It Works" }]}
        />

        <section className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="surface h-full rounded-3xl p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Nfc className="h-6 w-6 text-white" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold text-white">
                What is NFC?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Near Field Communication (NFC) is a short-range wireless technology
                built into most modern smartphones. A tiny NFC chip inside your
                TapBridge product stores your chosen link. When a customer holds
                their phone close, the phone reads the chip and opens the link —
                similar to contactless payments.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                No app, pairing or typing is required. NFC support varies by device
                and settings, which is why every TapBridge product also includes a
                QR code.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="surface h-full rounded-3xl p-7 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <QrCode className="h-6 w-6 text-white" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold text-white">
                What is a QR code?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                A QR (Quick Response) code is a scannable pattern that stores a URL.
                Customers open their phone camera, point it at the code and tap the
                link that appears. It works on virtually every smartphone.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                TapBridge generates a real QR code from the review URL you provide
                and prints it in high resolution on your product. The QR acts as a
                universal fallback when NFC is unavailable or disabled.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="Dual Functionality"
              title="Tap for NFC. Scan for QR."
              description="Both methods open the same destination. Customers choose whichever is easiest — your business gets the same outcome."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-3xl border border-white/8 bg-[#08080a] p-7 sm:p-9">
                <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                  <Nfc className="h-5 w-5 text-zinc-300" /> The NFC tap experience
                </h3>
                <div className="mt-7 space-y-6">
                  {nfcSteps.map((step, index) => (
                    <div key={step.title} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-zinc-300">
                        0{index + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="rounded-3xl border border-white/8 bg-[#08080a] p-7 sm:p-9">
                <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                  <ScanLine className="h-5 w-5 text-zinc-300" /> The QR scan experience
                </h3>
                <div className="mt-7 space-y-6">
                  {qrSteps.map((step, index) => (
                    <div key={step.title} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-zinc-300">
                        0{index + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mt-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 sm:p-12">
              <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
                    The Review Journey
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                    From happy customer to Google Review in seconds
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    Place your TapBridge product at the billing counter, on tables
                    or at reception. After a great experience, the customer taps or
                    scans, lands on your Google Review page and can write a review
                    while the experience is still fresh. No searching for your
                    business, no typing long links.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3 text-xs text-zinc-400">
                    {["Restaurants", "Salons", "Clinics", "Retail", "Hotels", "Services"].map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-2"
                        >
                          {item}
                        </span>
                      )
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Smartphone, label: "Customer taps or scans" },
                    { icon: ScanLine, label: "Review page opens" },
                    { icon: Star, label: "Customer rates experience" },
                    { icon: MessageSquareText, label: "Business receives review" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/8 bg-black/30 p-5 text-center"
                    >
                      <item.icon className="mx-auto h-6 w-6 text-zinc-200" />
                      <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="Customization & Production"
              title="Designed online. Finished by hand."
              description="The website preview is instant, but production is deliberately manual to ensure every product is correct, branded and tested."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productionSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <div className="surface surface-hover h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <step.icon className="h-5 w-5 text-zinc-200" />
                    </span>
                    <span className="font-display text-2xl font-semibold text-white/[0.08]">
                      0{index + 1}
                    </span>
                  </div>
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
        </section>

        <Reveal className="mt-16">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-white/8 bg-white/[0.02] px-6 py-10 text-center">
            <Cpu className="h-7 w-7 text-zinc-300" />
            <h2 className="text-2xl font-semibold text-white">
              Have a question about the technology?
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-500">
              Ask TapBridge about NFC compatibility, QR placement, customization or
              production timelines on WhatsApp.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/customize">Start Your Design</Button>
              <Button
                href={buildWhatsAppUrl(generalEnquiryMessage())}
                external
                variant="whatsapp"
              >
                <MessageSquareText className="h-4 w-4" />
                Chat on WhatsApp
              </Button>
            </div>
            <p className="flex items-center gap-2 text-xs text-zinc-600">
              <Truck className="h-3.5 w-3.5" />
              Dispatch and delivery timelines are confirmed manually after design approval.
            </p>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
