import {
  ArrowRight,
  Eye,
  Layers,
  MessageSquareText,
  Nfc,
  QrCode,
  Sparkles,
  Target,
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
import { LogoMark } from "../../components/common/Logo";
import { buildWhatsAppUrl, generalEnquiryMessage } from "../../utils/whatsapp";

const values = [
  {
    icon: Nfc,
    title: "Practical technology",
    text: "We use NFC and QR because they solve a real business problem simply — helping customers reach you without apps or friction.",
  },
  {
    icon: Sparkles,
    title: "Premium presentation",
    text: "Every product should feel like part of your brand. We care about materials, finish, layout and the small details.",
  },
  {
    icon: Target,
    title: "Honest experiences",
    text: "We are clear about what is automated, what is manual and what still requires a conversation with our team.",
  },
  {
    icon: Layers,
    title: "Built to grow",
    text: "Our frontend is designed for future backend integration, so the TapBridge experience can scale with the business.",
  },
];

export default function AboutPage() {
  useSeo(
    "About TapBridge",
    "TapBridge bridges businesses with better digital experiences through customized NFC + QR review products. Learn about our mission, vision and approach.",
    "/about"
  );

  return (
    <>
      <PageHero
        eyebrow="About TapBridge"
        title="Bridging businesses with better digital experiences"
        description="TapBridge is a technology-led brand creating customized NFC + QR products that make it effortless for customers to connect, tap and review."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />

        <section className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-5 rounded-[36px] bg-white/[0.03] blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/10">
                <img
                  src="/images/hero-collection.jpg"
                  alt="TapBridge NFC and QR product collection"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <LogoMark className="h-11 w-11" />
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      TapBridge
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-400">
                      Connect. Tap. Review.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Our Concept"
                title="A bridge between offline moments and online reputation"
              />
            </Reveal>
            <Reveal delay={60}>
              <p className="mt-6 text-base leading-relaxed text-zinc-400">
                Every day, businesses create great in-person experiences. But those
                experiences rarely turn into online reviews because the path is
                inconvenient — search for the business, find the right profile, then
                write the review. TapBridge removes that friction.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Our customized NFC + QR products live where the experience happens:
                on the counter, at the table, in a handshake. One tap or scan opens
                the review page, turning a physical interaction into a digital
                opportunity.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                  <Nfc className="h-5 w-5 text-zinc-200" />
                  <h3 className="mt-3 text-sm font-semibold text-white">
                    NFC technology
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                    Programmed chips that open your chosen link with a tap.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                  <QrCode className="h-5 w-5 text-zinc-200" />
                  <h3 className="mt-3 text-sm font-semibold text-white">
                    QR technology
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                    Universal scan access for devices without NFC support.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="surface h-full rounded-3xl p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Target className="h-6 w-6 text-white" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold text-white">Our mission</h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                To make review collection and digital connection effortless for
                every business through thoughtfully designed, reliable NFC + QR
                products — backed by honest communication and careful manual
                production.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="surface h-full rounded-3xl p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Eye className="h-6 w-6 text-white" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold text-white">Our vision</h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                To become a trusted digital experience partner for businesses —
                bridging physical spaces and digital identities with products that
                are simple to use, premium to present and easy to adopt.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="What Guides Us"
              title="Principles behind every TapBridge product"
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="surface surface-hover h-full rounded-2xl p-6">
                  <value.icon className="h-5 w-5 text-zinc-200" />
                  <h3 className="mt-4 text-sm font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-20">
          <div className="rounded-[32px] border border-white/10 bg-[#08080a] px-6 py-12 text-center sm:px-12">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Let's make your business review-ready
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-500">
              Explore the collection, customize your design and talk to TapBridge
              about bringing your product to life.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/shop">
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={buildWhatsAppUrl(generalEnquiryMessage())}
                external
                variant="whatsapp"
              >
                <MessageSquareText className="h-4 w-4" />
                Talk to TapBridge
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
