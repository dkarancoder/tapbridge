import { MessageSquareText } from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { faqs } from "../../data/faqs";
import {
  Accordion,
  Breadcrumbs,
  Button,
  Container,
  PageHero,
  Reveal,
} from "../../components/common";
import { buildWhatsAppUrl, generalEnquiryMessage } from "../../utils/whatsapp";

export default function FaqPage() {
  useSeo(
    "Frequently Asked Questions",
    "Answers about TapBridge NFC + QR products, customization, ordering, UPI payments, shipping and demonstration order tracking.",
    "/faq"
  );

  const categories = Array.from(new Set(faqs.map((faq) => faq.category)));

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Clear answers about NFC + QR technology, customization, frontend demonstration ordering, payments and delivery."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />

        <div className="mx-auto mt-10 max-w-4xl space-y-10">
          {categories.map((category) => (
            <Reveal key={category}>
              <section>
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500">
                  {category}
                </h2>
                <Accordion
                  items={faqs
                    .filter((faq) => faq.category === category)
                    .map(({ question, answer }) => ({ question, answer }))}
                />
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-14 max-w-4xl">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-white/8 bg-white/[0.02] px-6 py-10 text-center">
            <h2 className="text-xl font-semibold text-white">
              Still have a question?
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-zinc-500">
              Send TapBridge a prefilled WhatsApp message and get a direct answer
              about products, pricing, customization or your order.
            </p>
            <Button
              href={buildWhatsAppUrl(generalEnquiryMessage())}
              external
              variant="whatsapp"
            >
              <MessageSquareText className="h-4 w-4" />
              Ask on WhatsApp
            </Button>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
