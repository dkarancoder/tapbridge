import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  Info,
  MessageSquareText,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { getDemoOrder, updateDemoOrder } from "../../utils/orders";
import { formatDate, formatINR } from "../../utils/format";
import {
  buildWhatsAppUrl,
  paymentEnquiryMessage,
  UPI_ID,
} from "../../utils/whatsapp";
import { validateImageFile } from "../../utils/files";
import {
  Breadcrumbs,
  Button,
  Container,
  PageHero,
} from "../../components/common";
import { OrderTotals } from "../../components/checkout";
import { useToast } from "../../context/ToastContext";

const buildUpiUri = (amount?: number) => {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: "TapBridge",
    cu: "INR",
  });
  if (amount && amount > 0) params.set("am", amount.toFixed(2));
  return `upi://pay?${params.toString()}`;
};

export default function PaymentInstructionsPage() {
  useSeo(
    "UPI Payment Instructions",
    "Static UPI payment instructions for your TapBridge demonstration order. Payments require manual verification — no payment gateway is integrated.",
    "/payment-instructions"
  );
  const [searchParams] = useSearchParams();
  const referenceId = searchParams.get("ref") ?? "";
  const order = referenceId ? getDemoOrder(referenceId) : undefined;
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [screenshot, setScreenshot] = useState<{ url: string; name: string }>();
  const [submitted, setSubmitted] = useState(
    order?.status === "payment_submitted"
  );

  const upiUri = useMemo(() => buildUpiUri(order?.total), [order?.total]);

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      showToast("UPI ID copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast(`Copy this UPI ID manually: ${UPI_ID}`);
    }
  };

  const handleScreenshot = (file?: File) => {
    if (!file) return;
    const error = validateImageFile(file, 5);
    if (error) {
      showToast(error);
      return;
    }
    const url = URL.createObjectURL(file);
    setScreenshot({ url, name: file.name });
  };

  const confirmSubmission = () => {
    if (order) {
      updateDemoOrder(order.referenceId, {
        status: "payment_submitted",
        paymentScreenshotName: screenshot?.name,
        paymentSubmittedAt: new Date().toISOString(),
      });
    }
    setSubmitted(true);
    showToast("Payment submission noted locally. Manual verification is required.");
  };

  return (
    <>
      <PageHero
        eyebrow="Payment Instructions"
        title="Pay via UPI"
        description="Use the UPI ID or QR code below to make a payment. This page provides static instructions only — it does not process or verify payments."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Checkout", to: "/checkout" },
            { label: "Payment Instructions" },
          ]}
        />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/5 px-5 py-4 text-sm leading-relaxed text-amber-100/90">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Your payment requires manual verification by TapBridge. This frontend
            demonstration does not process or verify payments. Never share UPI PINs
            or OTPs with anyone.
          </p>
        </div>

        {referenceId && !order && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/5 px-5 py-4 text-sm text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            No local demonstration order was found for reference "{referenceId}".
            You can still use the UPI details below, or check your reference on the
            tracking page.
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-8">
            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">UPI payment details</h2>
              <div className="mt-6 grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
                <div className="mx-auto">
                  <div className="rounded-2xl bg-white p-4 shadow-xl">
                    <QRCodeSVG value={upiUri} size={190} level="M" marginSize={0} />
                  </div>
                  <p className="mt-2 text-center text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                    Generated locally from the configured UPI ID
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    UPI ID
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <code className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white">
                      {UPI_ID}
                    </code>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={copyUpi}
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "Copied" : "Copy UPI ID"}
                    </Button>
                  </div>
                  {order && (
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                        Amount to pay
                      </p>
                      <p className="mt-1 text-3xl font-semibold text-white">
                        {formatINR(order.total)}
                      </p>
                    </div>
                  )}
                  <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                    <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    Scan with any UPI app or copy the UPI ID. Verify the recipient
                    name before approving the payment in your app.
                  </p>
                </div>
              </div>
            </section>

            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">How to pay</h2>
              <ol className="mt-6 space-y-4">
                {[
                  "Open your preferred UPI app (Google Pay, PhonePe, Paytm, BHIM or your bank app).",
                  `Scan the QR code or pay to UPI ID ${UPI_ID}.`,
                  order
                    ? `Enter the exact amount of ${formatINR(order.total)} and add reference ${order.referenceId} in the note if possible.`
                    : "Enter the amount shared by TapBridge and add your order reference in the note if possible.",
                  "Complete the payment using your UPI PIN. TapBridge never asks for your PIN or OTP.",
                  "Optionally select a payment screenshot below for local preview, then confirm your submission.",
                  "Send your order reference and payment screenshot to TapBridge on WhatsApp for manual verification.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-xs font-semibold text-zinc-300">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-zinc-400">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">
                Payment screenshot
              </h2>
              <p className="mt-2 text-sm text-zinc-500">
                Select a screenshot to preview it locally. It is not uploaded to any
                server and cannot be submitted to TapBridge without a backend.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <label
                  htmlFor="screenshot"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white transition hover:border-white/30"
                >
                  <ImagePlus className="h-4 w-4" />
                  {screenshot ? "Change screenshot" : "Select screenshot"}
                </label>
                <input
                  id="screenshot"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleScreenshot(e.target.files?.[0])}
                />
                {screenshot && (
                  <span className="text-xs text-zinc-500">{screenshot.name}</span>
                )}
              </div>
              {screenshot && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-3">
                  <img
                    src={screenshot.url}
                    alt="Payment screenshot preview"
                    className="mx-auto max-h-80 rounded-xl object-contain"
                  />
                </div>
              )}
            </section>
          </div>

          <div>
            <div className="space-y-6 lg:sticky lg:top-28">
              {order ? (
                <div className="surface rounded-3xl p-6 sm:p-7">
                  <h2 className="text-lg font-semibold text-white">
                    Order summary
                  </h2>
                  <div className="mt-5 space-y-2 text-sm">
                    <div className="flex justify-between gap-4 text-zinc-400">
                      <span>Reference</span>
                      <span className="font-mono text-xs text-white">
                        {order.referenceId}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 text-zinc-400">
                      <span>Customer</span>
                      <span className="text-zinc-200">{order.customer.name}</span>
                    </div>
                    <div className="flex justify-between gap-4 text-zinc-400">
                      <span>Created</span>
                      <span className="text-right text-zinc-200">
                        {formatDate(order.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-white/8 pt-5">
                    <OrderTotals
                      subtotal={order.subtotal}
                      deliveryCharge={order.deliveryCharge}
                      total={order.total}
                    />
                  </div>
                </div>
              ) : (
                <div className="surface rounded-3xl p-6 text-sm leading-relaxed text-zinc-400">
                  <Info className="h-5 w-5 text-zinc-300" />
                  <p className="mt-3">
                    Open this page from checkout to see your exact payable amount
                    and order reference. You can also use the generic UPI details
                    to pay an amount confirmed by TapBridge.
                  </p>
                </div>
              )}

              <div className="surface rounded-3xl p-6 sm:p-7">
                {submitted ? (
                  <div className="text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                      <CheckCircle2 className="h-6 w-6 text-emerald-300" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      Payment submission noted locally
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                      This is not a verification. TapBridge must manually verify
                      your payment. Share your reference and screenshot on
                      WhatsApp to continue.
                    </p>
                    {order && (
                      <Button
                        to={`/order-confirmation?ref=${encodeURIComponent(
                          order.referenceId
                        )}`}
                        fullWidth
                        className="mt-5"
                      >
                        View Order Confirmation
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ) : (
                  <>
                    <h3 className="text-base font-semibold text-white">
                      Confirm payment submission
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                      Only confirm after completing the UPI payment in your app.
                      This does not verify payment automatically.
                    </p>
                    <Button
                      type="button"
                      fullWidth
                      className="mt-5"
                      onClick={confirmSubmission}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      I Have Made the Payment
                    </Button>
                  </>
                )}
                <Button
                  href={buildWhatsAppUrl(
                    paymentEnquiryMessage(
                      order?.referenceId,
                      order ? formatINR(order.total) : undefined
                    )
                  )}
                  external
                  variant="whatsapp"
                  fullWidth
                  className="mt-3"
                >
                  <MessageSquareText className="h-4 w-4" />
                  Payment Enquiry on WhatsApp
                </Button>
              </div>

              <p className="text-center text-xs text-zinc-600">
                Need to check an existing demo order?{" "}
                <Link
                  to="/track-order"
                  className="text-zinc-400 underline underline-offset-4 hover:text-white"
                >
                  Track your order
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
