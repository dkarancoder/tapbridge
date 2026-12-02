import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, MessageSquareText } from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import {
  Breadcrumbs,
  Button,
  Container,
  PageHero,
} from "../../components/common";
import { buildWhatsAppUrl, generalEnquiryMessage } from "../../utils/whatsapp";
import { cn } from "../../utils/cn";

const policyLinks = [
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Shipping Policy", to: "/shipping-policy" },
  { label: "Cancellation & Refund", to: "/cancellation-refund" },
];

export const PolicyLayout = ({
  title,
  description,
  path,
  children,
}: {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
}) => {
  useSeo(title, description, path);
  return (
    <>
      <PageHero eyebrow="Policies" title={title} description={description} />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Policies", to: "/terms" },
            { label: title },
          ]}
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" aria-label="Policy pages">
              {policyLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    "whitespace-nowrap rounded-xl px-4 py-3 text-sm transition",
                    path === link.to
                      ? "bg-white/8 text-white"
                      : "text-zinc-500 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>

          <article className="min-w-0">
            <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/5 px-5 py-4 text-sm leading-relaxed text-amber-100/90">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                <strong>Editable template:</strong> this policy is professional
                starter content and requires final review by the business owner
                and a qualified legal professional before commercial use. Business
                registration, GSTIN, legal address and licensing details have not
                been invented or published.
              </p>
            </div>
            <div className="space-y-8">{children}</div>
            <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Questions about this policy?
                </h2>
                <p className="mt-1 text-xs text-zinc-500">
                  Contact TapBridge for clarification before placing an order.
                </p>
              </div>
              <Button
                href={buildWhatsAppUrl(generalEnquiryMessage())}
                external
                variant="whatsapp"
                size="sm"
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                Ask on WhatsApp
              </Button>
            </div>
          </article>
        </div>
      </Container>
    </>
  );
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section>
    <h2 className="text-lg font-semibold text-white">{title}</h2>
    <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-400">
      {children}
    </div>
  </section>
);

export function TermsPage() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      description="The terms governing use of the TapBridge website, frontend demonstration features and customized NFC + QR products."
      path="/terms"
    >
      <Section title="1. Acceptance of terms">
        <p>
          By accessing this website, you agree to these Terms &amp; Conditions. If
          you do not agree, please do not use the website. These terms should be
          read together with our Privacy, Shipping and Cancellation &amp; Refund
          policies.
        </p>
      </Section>
      <Section title="2. Frontend-only demonstration scope">
        <p>
          This website is a frontend demonstration. Cart data, customization
          previews and demonstration orders are stored only in your browser using
          local storage. Checkout generates a local reference ID and does not
          transmit an order to TapBridge or any server.
        </p>
        <p>
          A demonstration order is not a confirmed business order. Real orders are
          accepted only after direct confirmation with TapBridge through WhatsApp
          or another officially communicated channel.
        </p>
      </Section>
      <Section title="3. Products and customization">
        <p>
          Product images and live design previews are illustrative. Final
          production artwork is prepared manually and shared for approval before
          printing. Physical NFC programming is completed manually by TapBridge.
        </p>
        <p>
          You are responsible for providing an accurate Google Review URL,
          business details, logo files and instructions. URL format validation on
          this website does not verify that a destination exists, is correct or
          belongs to your business.
        </p>
      </Section>
      <Section title="4. Pricing and sample prices">
        <p>
          NFC + QR Sticker prices are displayed as fixed quantity tiers. NFC
          Business Cards and Acrylic NFC Review Stands may display configurable or
          sample prices until final pricing is confirmed. Sample prices are clearly
          marked and are not binding quotations.
        </p>
        <p>
          Final pricing, taxes if applicable, delivery charges and production
          timelines are confirmed manually before a real order is accepted.
        </p>
      </Section>
      <Section title="5. Payments">
        <p>
          This website does not integrate a payment gateway and does not process or
          verify payments. UPI details are provided as static payment instructions.
          Payment confirmation requires manual verification by TapBridge. Never
          share your UPI PIN, password or OTP with anyone.
        </p>
      </Section>
      <Section title="6. Acceptable use">
        <p>
          You must not upload unlawful, infringing or offensive content, attempt to
          disrupt the website, or use the customization tools to generate codes for
          deceptive or harmful destinations. You confirm that you have the right to
          use any logo or design you provide.
        </p>
      </Section>
      <Section title="7. Intellectual property">
        <p>
          The TapBridge name, logo, website design and original content are
          protected by applicable intellectual property laws. Customer-provided
          logos and brand assets remain the property of their respective owners.
        </p>
      </Section>
      <Section title="8. Limitation of liability">
        <p>
          To the maximum extent permitted by law, TapBridge is not liable for
          indirect or consequential losses arising from use of this frontend
          demonstration, including reliance on local storage, browser data loss,
          incorrect customer-provided URLs or third-party platform behaviour.
        </p>
      </Section>
      <Section title="9. Changes and contact">
        <p>
          TapBridge may update these terms as the website and business evolve.
          Continued use after updates constitutes acceptance. For questions, use
          the Contact page or WhatsApp support before placing an order.
        </p>
      </Section>
    </PolicyLayout>
  );
}

export function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      description="How the TapBridge frontend handles information entered into your browser, local storage and third-party contact channels."
      path="/privacy"
    >
      <Section title="1. Frontend-only data handling">
        <p>
          This website does not operate a backend database. Information you enter —
          including cart items, customization details and demonstration orders — is
          stored in your browser's local storage so the experience can persist
          after refresh. It is not transmitted to TapBridge by this website.
        </p>
      </Section>
      <Section title="2. Information you provide">
        <p>
          Depending on how you use the website, you may enter your name, mobile
          number, email, shipping address, business details, Google Review URL,
          special instructions and uploaded images. This information remains in
          your browser unless you choose to share it through WhatsApp or email.
        </p>
      </Section>
      <Section title="3. File uploads and previews">
        <p>
          Logos, design files and payment screenshots are processed locally in your
          browser for preview. They are not uploaded to a server by this frontend.
          Payment screenshots are for local preview only and cannot be verified or
          submitted to the business through this website.
        </p>
      </Section>
      <Section title="4. Local storage and your control">
        <p>
          You can remove locally stored data by clearing your browser storage or
          site data. Doing so may remove your cart and demonstration orders. The
          website does not use advertising trackers. If analytics or backend
          services are added in the future, this policy will be updated.
        </p>
      </Section>
      <Section title="5. Third-party services">
        <p>
          WhatsApp, email providers, social networks, Google and UPI apps are
          third-party services governed by their own privacy policies. When you
          follow a link or send a message, the information you share is handled by
          that service. Review their policies before sharing sensitive details.
        </p>
      </Section>
      <Section title="6. Payments">
        <p>
          No payment gateway is integrated. UPI payments are made in your chosen
          third-party app. TapBridge does not receive your UPI PIN, password or OTP
          through this website and will never ask for them.
        </p>
      </Section>
      <Section title="7. Data retention and future changes">
        <p>
          Local data remains until you clear it or until browser storage limits are
          reached. If a backend is introduced in the future, data collection,
          retention, security and deletion practices will be described in a revised
          policy before those features are enabled.
        </p>
      </Section>
      <Section title="8. Contact">
        <p>
          For privacy questions, contact TapBridge through the Contact page or
          WhatsApp. Business identity and address details will be added after final
          business-owner and legal review.
        </p>
      </Section>
    </PolicyLayout>
  );
}

export function ShippingPage() {
  return (
    <PolicyLayout
      title="Shipping Policy"
      description="Production, dispatch and delivery information for customized TapBridge NFC + QR products across India."
      path="/shipping-policy"
    >
      <Section title="1. Production before dispatch">
        <p>
          Every TapBridge product is customized, manually programmed and quality
          checked. Production begins only after design approval and confirmation of
          the order with TapBridge. Indicative production time is 3–7 business days
          after approval; final timelines are confirmed manually.
        </p>
      </Section>
      <Section title="2. Delivery coverage and timelines">
        <p>
          Delivery is currently intended for addresses within India. Indicative
          transit time after dispatch is 3–7 business days depending on destination
          and courier availability. Remote locations may take longer. International
          shipping is not offered through this frontend demonstration.
        </p>
      </Section>
      <Section title="3. Delivery charges">
        <p>
          Delivery is free for product subtotals of ₹999 or more. A delivery charge
          of ₹79 applies below ₹999. Charges are calculated in the cart and checkout
          and may be revised after final business review. Any change will be
          communicated before a real order is confirmed.
        </p>
      </Section>
      <Section title="4. Address accuracy">
        <p>
          Please provide a complete shipping address, city, state, valid six-digit
          PIN code and reachable mobile number. TapBridge is not responsible for
          delays or failed delivery caused by incorrect or incomplete details
          supplied by the customer.
        </p>
      </Section>
      <Section title="5. Dispatch updates and tracking">
        <p>
          Real shipment details are shared manually by TapBridge after dispatch.
          The Track Order page on this website is a frontend demonstration using
          locally stored orders only. It does not provide live courier tracking or
          real-world shipment information.
        </p>
      </Section>
      <Section title="6. Delays and delivery issues">
        <p>
          Courier delays, weather, regional restrictions and other events outside
          our control may affect delivery. If a shipment is delayed, lost or arrives
          damaged, contact TapBridge on WhatsApp with your order reference and,
          where relevant, photographs of the package.
        </p>
      </Section>
    </PolicyLayout>
  );
}

export function RefundPage() {
  return (
    <PolicyLayout
      title="Cancellation & Refund Policy"
      description="Cancellation, replacement and refund guidelines for customized TapBridge NFC + QR products."
      path="/cancellation-refund"
    >
      <Section title="1. Made-to-order products">
        <p>
          TapBridge products are customized with your branding, review URL and
          design. Because they are made to order, cancellation and refund requests
          are handled manually and depend on the production stage.
        </p>
      </Section>
      <Section title="2. Cancellation before production">
        <p>
          You may request cancellation on WhatsApp before design work or production
          begins. If no production work has started, any verified payment will be
          refunded after manual review. Once design preparation, printing or NFC
          programming has started, cancellation may not be possible.
        </p>
      </Section>
      <Section title="3. Customer-provided details">
        <p>
          Refunds are not provided for products manufactured correctly according to
          approved artwork and customer-provided details. This includes an incorrect
          Google Review URL, spelling errors approved in the artwork, or a
          destination that does not behave as expected. Please verify all details
          before approval.
        </p>
      </Section>
      <Section title="4. Damaged, defective or incorrect products">
        <p>
          If your product arrives damaged, defective or different from the approved
          design, contact TapBridge on WhatsApp within 48 hours of delivery with
          your order reference, clear photographs and a description of the issue.
          After manual review, TapBridge may offer a replacement or refund as
          appropriate.
        </p>
      </Section>
      <Section title="5. Refund processing">
        <p>
          Approved refunds are processed to the original UPI ID or another verified
          method after confirmation. An indicative processing time is 5–7 business
          days after approval, depending on the payment provider. This website does
          not automatically issue refunds.
        </p>
      </Section>
      <Section title="6. Payment verification and demo orders">
        <p>
          Payments require manual verification and are not automatically verified by
          this frontend. Locally generated demonstration orders involve no real
          payment or refund obligation unless a separate real order is confirmed
          with TapBridge.
        </p>
      </Section>
      <Section title="7. How to request help">
        <p>
          Contact TapBridge on WhatsApp at  with your reference ID,
          mobile number and relevant details. Each request is reviewed individually
          and honestly; no automated refund decision is made by this website.
        </p>
      </Section>
    </PolicyLayout>
  );
}
