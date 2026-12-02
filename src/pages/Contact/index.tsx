import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageSquareText,
  Send,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import {
  Breadcrumbs,
  Button,
  Container,
  FieldLabel,
  Input,
  PageHero,
  Reveal,
  Select,
  Textarea,
} from "../../components/common";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  generalEnquiryMessage,
  WHATSAPP_DISPLAY,
} from "../../utils/whatsapp";
import { useToast } from "../../context/ToastContext";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v6h4v-6h3.2l.8-4h-4V9c0-.6.4-1 1-1Z" />
  </svg>
);

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  mobile: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => !value || /^[6-9]\d{9}$/.test(value),
      "Enter a valid 10-digit Indian mobile number"
    ),
  subject: z.string().trim().min(3, "Please enter a subject"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
  channel: z.enum(["whatsapp", "email"]),
});

type ContactValues = z.infer<typeof schema>;

const contactCards = [
  {
    icon: MessageSquareText,
    title: "WhatsApp",
    value: WHATSAPP_DISPLAY,
    note: "Fastest way to discuss products, designs and orders.",
    href: buildWhatsAppUrl(generalEnquiryMessage()),
  },
  {
    icon: Mail,
    title: "Email",
    value: CONTACT_EMAIL,
    note: "Placeholder email — replace with the final business address.",
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: MapPin,
    title: "Business Location",
    value: "India · Location placeholder",
    note: "Final business address will be published after confirmation.",
    href: undefined,
  },
];

export default function ContactPage() {
  useSeo(
    "Contact TapBridge",
    "Contact TapBridge on WhatsApp, email or social media for NFC + QR product enquiries, customization, orders and payment questions.",
    "/contact"
  );
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { channel: "whatsapp" },
    mode: "onBlur",
  });
  const channel = watch("channel");

  const onSubmit = (data: ContactValues) => {
    const text = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.mobile ? `Mobile: +91 ${data.mobile}` : "",
      "",
      data.message,
    ]
      .filter(Boolean)
      .join("\n");

    if (data.channel === "whatsapp") {
      window.open(
        buildWhatsAppUrl(`Hello TapBridge!\nSubject: ${data.subject}\n\n${text}`),
        "_blank",
        "noopener,noreferrer"
      );
      showToast("Opening WhatsApp with your prepared enquiry…");
    } else {
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        data.subject
      )}&body=${encodeURIComponent(text)}`;
      window.location.href = mailto;
      showToast("Opening your email app with the prepared enquiry…");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your review product"
        description="Reach TapBridge for product guidance, customization, design approvals, order questions and payment enquiries."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {contactCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 70}>
              <div className="surface surface-hover h-full rounded-2xl p-6">
                <card.icon className="h-5 w-5 text-zinc-200" />
                <h2 className="mt-4 text-sm font-semibold text-white">
                  {card.title}
                </h2>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="mt-1.5 block break-all text-sm text-zinc-300 underline-offset-4 hover:underline"
                  >
                    {card.value}
                  </a>
                ) : (
                  <p className="mt-1.5 text-sm text-zinc-300">{card.value}</p>
                )}
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  {card.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="surface rounded-3xl p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-white">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                This frontend form does not save your message. It opens WhatsApp or
                your email app with a prepared enquiry that you can send.
              </p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel label="Your Name" htmlFor="name" required />
                  <Input
                    id="name"
                    placeholder="Full name"
                    error={errors.name?.message}
                    {...register("name")}
                  />
                </div>
                <div>
                  <FieldLabel label="Email Address" htmlFor="email" required />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                </div>
                <div>
                  <FieldLabel label="Mobile Number" htmlFor="mobile" hint="Optional" />
                  <Input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit number"
                    error={errors.mobile?.message}
                    {...register("mobile")}
                  />
                </div>
                <div>
                  <FieldLabel label="Subject" htmlFor="subject" required />
                  <Input
                    id="subject"
                    placeholder="Product / order enquiry"
                    error={errors.subject?.message}
                    {...register("subject")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel label="Message" htmlFor="message" required />
                  <Textarea
                    id="message"
                    placeholder="Tell us what you need help with…"
                    error={errors.message?.message}
                    {...register("message")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel label="Send enquiry via" htmlFor="channel" required />
                  <Select id="channel" {...register("channel")}>
                    <option value="whatsapp" className="bg-[#141418]">
                      WhatsApp (opens prefilled chat)
                    </option>
                    <option value="email" className="bg-[#141418]">
                      Email (opens your email app)
                    </option>
                  </Select>
                </div>
              </div>
              <Button type="submit" size="lg" className="mt-7">
                <Send className="h-4 w-4" />
                {channel === "whatsapp" ? "Open WhatsApp Enquiry" : "Open Email Enquiry"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </Reveal>

          <Reveal delay={80}>
            <div className="space-y-6">
              <div className="surface rounded-3xl p-7">
                <h2 className="text-lg font-semibold text-white">
                  Follow TapBridge
                </h2>
                <p className="mt-2 text-sm text-zinc-500">
                  Social links are placeholders until official profiles are
                  published.
                </p>
                <div className="mt-5 space-y-3">
                  <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3.5 text-sm text-zinc-300 transition hover:border-white/20 hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    Instagram
                    <ArrowRight className="ml-auto h-4 w-4 text-zinc-600" />
                  </a>
                  <a
                    href="https://facebook.com/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3.5 text-sm text-zinc-300 transition hover:border-white/20 hover:text-white"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    Facebook
                    <ArrowRight className="ml-auto h-4 w-4 text-zinc-600" />
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.04] p-7">
                <MessageSquareText className="h-6 w-6 text-emerald-300" />
                <h2 className="mt-4 text-lg font-semibold text-white">
                  Prefer WhatsApp?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Start a prefilled chat with TapBridge for product, customization,
                  order, payment or design approval questions.
                </p>
                <Button
                  href={buildWhatsAppUrl(generalEnquiryMessage())}
                  external
                  variant="whatsapp"
                  fullWidth
                  className="mt-5"
                >
                  Chat on {WHATSAPP_DISPLAY}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
