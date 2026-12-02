import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Info,
  MapPin,
  MessageSquareText,
  Package,
  Search,
  ShoppingBag,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { getDemoOrder } from "../../utils/orders";
import { formatDate, formatINR } from "../../utils/format";
import {
  buildWhatsAppUrl,
  designApprovalEnquiryMessage,
  orderEnquiryMessage,
} from "../../utils/whatsapp";
import {
  Breadcrumbs,
  Button,
  Container,
  EmptyState,
  PageHero,
} from "../../components/common";
import { OrderItemsList, OrderTotals } from "../../components/checkout";

export default function OrderConfirmationPage() {
  useSeo(
    "Order Confirmation",
    "View your locally generated TapBridge demonstration order reference, order summary and next steps.",
    "/order-confirmation"
  );
  const [searchParams] = useSearchParams();
  const referenceId = searchParams.get("ref") ?? "";
  const order = referenceId ? getDemoOrder(referenceId) : undefined;

  if (!order) {
    return (
      <>
        <PageHero
          eyebrow="Order Confirmation"
          title="Demonstration order"
          description="Local order references are stored only in this browser."
        />
        <Container className="py-14">
          <EmptyState
            icon={<Package className="h-6 w-6" />}
            title="Order reference not found"
            description={
              referenceId
                ? `No local demonstration order matches "${referenceId}" in this browser.`
                : "No order reference was provided. Complete checkout to generate a local demonstration order."
            }
            action={
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button to="/shop">Continue Shopping</Button>
                <Button to="/track-order" variant="secondary">
                  Track an Order
                </Button>
              </div>
            }
          />
        </Container>
      </>
    );
  }

  const reviewUrls = Array.from(
    new Set(
      order.items
        .map((item) => item.customization?.reviewUrl)
        .filter((url): url is string => Boolean(url))
    )
  );

  return (
    <>
      <PageHero
        eyebrow="Order Confirmation"
        title="Your demonstration order is ready"
        description="A local reference has been generated in this browser. Review the details below and contact TapBridge to convert this into a real business order."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Order Confirmation" },
          ]}
        />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/5 px-5 py-4 text-sm leading-relaxed text-amber-100/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>This is a locally generated demonstration order.</strong> It
            has not been transmitted to TapBridge or saved on a server. A real
            order is confirmed only after TapBridge manually reviews your
            requirements and payment on WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <section className="surface rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10">
                    <CheckCircle2 className="h-6 w-6 text-emerald-300" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                      Local reference ID
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-white">
                      {order.referenceId}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  {order.status === "payment_submitted"
                    ? "Payment submitted locally"
                    : "Payment pending"}
                </span>
              </div>
              <div className="mt-6 grid gap-4 border-t border-white/8 pt-6 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-zinc-600">
                    Customer
                  </p>
                  <p className="mt-1.5 text-zinc-200">{order.customer.name}</p>
                  <p className="mt-0.5 text-zinc-500">+91 {order.customer.mobile}</p>
                  <p className="mt-0.5 text-zinc-500">{order.customer.email}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-zinc-600">
                    Created
                  </p>
                  <p className="mt-1.5 text-zinc-200">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
              </div>
            </section>

            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <ShoppingBag className="h-5 w-5 text-zinc-400" />
                Products &amp; customization
              </h2>
              <OrderItemsList items={order.items} />
            </section>

            {reviewUrls.length > 0 && (
              <section className="surface rounded-3xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-white">
                  Google Review URL{reviewUrls.length > 1 ? "s" : ""}
                </h2>
                <ul className="mt-4 space-y-2">
                  {reviewUrls.map((url) => (
                    <li
                      key={url}
                      className="break-all rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-sm text-zinc-300"
                    >
                      {url}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                  URL format is validated on this website, but the destination is
                  not verified. TapBridge will confirm it manually before
                  production.
                </p>
              </section>
            )}

            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <MapPin className="h-5 w-5 text-zinc-400" />
                Shipping address
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {order.customer.address}
                <br />
                {order.customer.city}, {order.customer.state} — {order.customer.pincode}
              </p>
              {order.orderNotes && (
                <div className="mt-5 border-t border-white/8 pt-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-zinc-600">
                    Order notes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {order.orderNotes}
                  </p>
                </div>
              )}
            </section>
          </div>

          <div>
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="surface rounded-3xl p-6 sm:p-7">
                <h2 className="text-lg font-semibold text-white">Payment summary</h2>
                <div className="mt-5">
                  <OrderTotals
                    subtotal={order.subtotal}
                    deliveryCharge={order.deliveryCharge}
                    total={order.total}
                  />
                </div>
                <Button
                  to={`/payment-instructions?ref=${encodeURIComponent(
                    order.referenceId
                  )}`}
                  fullWidth
                  className="mt-6"
                >
                  <CreditCard className="h-4 w-4" />
                  View UPI Payment Instructions
                </Button>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-zinc-600">
                  Payment requires manual verification. No gateway is integrated.
                </p>
              </div>

              <div className="surface rounded-3xl p-6 sm:p-7">
                <h2 className="text-base font-semibold text-white">
                  Next steps
                </h2>
                <ol className="mt-4 space-y-3 text-sm text-zinc-400">
                  <li className="flex gap-3">
                    <span className="text-zinc-600">01</span>
                    Complete the UPI payment using the instructions.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-zinc-600">02</span>
                    Share your reference and payment screenshot on WhatsApp.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-zinc-600">03</span>
                    Approve the production artwork prepared by TapBridge.
                  </li>
                </ol>
                <Button
                  href={buildWhatsAppUrl(orderEnquiryMessage(order.referenceId))}
                  external
                  variant="whatsapp"
                  fullWidth
                  className="mt-6"
                >
                  <MessageSquareText className="h-4 w-4" />
                  Contact on WhatsApp
                </Button>
                <Button
                  href={buildWhatsAppUrl(
                    designApprovalEnquiryMessage(order.referenceId)
                  )}
                  external
                  variant="ghost"
                  size="sm"
                  fullWidth
                  className="mt-2"
                >
                  Design approval enquiry
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <Button to="/shop" variant="secondary" fullWidth>
                  Continue Shopping
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  to={`/track-order?ref=${encodeURIComponent(order.referenceId)}`}
                  variant="outline"
                  fullWidth
                >
                  <Search className="h-4 w-4" />
                  Track This Order
                </Button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-zinc-600">
          Total payable amount: {formatINR(order.total)} · Local reference:{" "}
          {order.referenceId}
        </p>
      </Container>
    </>
  );
}
