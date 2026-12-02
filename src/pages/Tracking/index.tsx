import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams } from "react-router-dom";
import {
  BadgeCheck,
  Box,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  Info,
  MessageSquareText,
  PackageCheck,
  QrCode,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { getDemoOrder } from "../../utils/orders";
import type { DemoOrder } from "../../types";
import { formatDate, formatINR } from "../../utils/format";
import {
  buildWhatsAppUrl,
  orderEnquiryMessage,
} from "../../utils/whatsapp";
import {
  Breadcrumbs,
  Button,
  Container,
  FieldLabel,
  Input,
  PageHero,
} from "../../components/common";
import { OrderItemsList, OrderTotals } from "../../components/checkout";
import { cn } from "../../utils/cn";

const schema = z.object({
  referenceId: z.string().trim().min(4, "Enter your order reference ID"),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter the 10-digit mobile number used at checkout"),
});

type TrackingValues = z.infer<typeof schema>;

const timeline = [
  { label: "Order Placed", icon: ClipboardCheck },
  { label: "Payment Pending", icon: CreditCard },
  { label: "Payment Verified", icon: BadgeCheck },
  { label: "Design Received", icon: FileCheck2 },
  { label: "Design Approval Pending", icon: FileCheck2 },
  { label: "Design Approved", icon: BadgeCheck },
  { label: "QR Code Generated", icon: QrCode },
  { label: "NFC Programming Completed", icon: QrCode },
  { label: "Quality Check Completed", icon: PackageCheck },
  { label: "Dispatched", icon: Truck },
  { label: "Delivered", icon: Box },
];

export default function TrackingPage() {
  useSeo(
    "Track Your Order",
    "Track a locally stored TapBridge demonstration order using your reference ID and mobile number. Demonstration timeline only — no live courier tracking.",
    "/track-order"
  );
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState<DemoOrder>();
  const [searched, setSearched] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TrackingValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      referenceId: searchParams.get("ref") ?? "",
      mobile: "",
    },
  });

  const onSubmit = (data: TrackingValues) => {
    const found = getDemoOrder(data.referenceId);
    if (found && found.customer.mobile === data.mobile) {
      setOrder(found);
    } else {
      setOrder(undefined);
    }
    setSearched(true);
  };

  const currentStep = order?.status === "payment_submitted" ? 1 : 1;

  return (
    <>
      <PageHero
        eyebrow="Order Tracking"
        title="Track your demonstration order"
        description="Enter your local reference ID and the mobile number used at checkout. Only orders stored in this browser can be found."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Track Order" },
          ]}
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="surface rounded-3xl p-6 sm:p-8"
            >
              <h2 className="text-lg font-semibold text-white">
                Find your order
              </h2>
              <div className="mt-6 space-y-5">
                <div>
                  <FieldLabel label="Order Reference ID" htmlFor="referenceId" required />
                  <Input
                    id="referenceId"
                    placeholder="e.g. TB-XXXXXX-XXXX"
                    error={errors.referenceId?.message}
                    {...register("referenceId")}
                  />
                </div>
                <div>
                  <FieldLabel label="Mobile Number" htmlFor="mobile" required />
                  <Input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    error={errors.mobile?.message}
                    {...register("mobile")}
                  />
                </div>
                <Button type="submit" fullWidth>
                  <Search className="h-4 w-4" />
                  Track Demo Order
                </Button>
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-zinc-600">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Both details must match exactly. Clearing browser storage removes
                local demonstration orders.
              </p>
            </form>

            <div className="mt-6 rounded-3xl border border-white/8 bg-white/[0.02] p-6">
              <h3 className="text-sm font-semibold text-white">
                Need real shipment updates?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                This page does not show live courier tracking. Contact TapBridge
                on WhatsApp for actual production and dispatch updates.
              </p>
              <Button
                href={buildWhatsAppUrl(
                  orderEnquiryMessage(order?.referenceId)
                )}
                external
                variant="whatsapp"
                size="sm"
                className="mt-4"
              >
                <MessageSquareText className="h-3.5 w-3.5" />
                Order Enquiry
              </Button>
            </div>
          </div>

          <div>
            {!searched && (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-16 text-center">
                <Search className="h-8 w-8 text-zinc-700" />
                <h3 className="mt-4 text-base font-semibold text-white">
                  Your order timeline will appear here
                </h3>
                <p className="mt-2 max-w-sm text-sm text-zinc-500">
                  Enter the reference and mobile number from your demo checkout.
                </p>
              </div>
            )}

            {searched && !order && (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl border border-red-400/15 bg-red-400/[0.03] px-6 py-16 text-center">
                <XCircle className="h-8 w-8 text-red-300/70" />
                <h3 className="mt-4 text-base font-semibold text-white">
                  No matching demonstration order
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
                  Check the reference ID and mobile number. Only orders created in
                  this browser can be found. If you checked out on another device
                  or browser, the order will not appear here.
                </p>
              </div>
            )}

            {order && (
              <div className="space-y-6">
                <div className="surface rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                        Reference
                      </p>
                      <p className="mt-1 font-mono text-lg font-semibold text-white">
                        {order.referenceId}
                      </p>
                      <p className="mt-2 text-sm text-zinc-400">
                        {order.customer.name} · +91 {order.customer.mobile}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      {order.status === "payment_submitted"
                        ? "Payment submitted locally"
                        : "Payment pending"}
                    </span>
                  </div>
                  <div className="mt-5 border-t border-white/8 pt-5">
                    <OrderTotals
                      subtotal={order.subtotal}
                      deliveryCharge={order.deliveryCharge}
                      total={order.total}
                    />
                  </div>
                  <p className="mt-4 text-xs text-zinc-600">
                    Created {formatDate(order.createdAt)} · Stored locally in this
                    browser
                  </p>
                </div>

                <div className="surface rounded-3xl p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-lg font-semibold text-white">
                      Order timeline
                    </h2>
                    <span className="rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-amber-200">
                      Demonstration data
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    Sample frontend timeline only. Future stages are illustrative
                    and do not represent live production, payment verification or
                    courier status.
                  </p>
                  <ol className="mt-7 space-y-0">
                    {timeline.map((step, index) => {
                      const completed = index === 0;
                      const current = index === currentStep;
                      return (
                        <li key={step.label} className="relative flex gap-4 pb-7 last:pb-0">
                          {index < timeline.length - 1 && (
                            <span
                              className={cn(
                                "absolute left-[15px] top-8 h-[calc(100%-20px)] w-px",
                                completed ? "bg-white/25" : "bg-white/8"
                              )}
                            />
                          )}
                          <span
                            className={cn(
                              "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                              completed && "border-white/40 bg-white/10 text-white",
                              current && !completed && "border-amber-300/40 bg-amber-300/10 text-amber-200",
                              !completed && !current && "border-white/8 bg-white/[0.02] text-zinc-700"
                            )}
                          >
                            {completed ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <step.icon className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <div className="pt-1">
                            <p
                              className={cn(
                                "text-sm font-medium",
                                completed || current ? "text-white" : "text-zinc-600"
                              )}
                            >
                              {step.label}
                            </p>
                            <p className="mt-0.5 text-xs text-zinc-600">
                              {completed
                                ? "Completed locally"
                                : current
                                ? order.status === "payment_submitted"
                                  ? "Submission noted — verification pending"
                                  : "Awaiting payment"
                                : "Sample future stage"}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="surface rounded-3xl p-6 sm:p-8">
                  <h2 className="text-lg font-semibold text-white">Items</h2>
                  <OrderItemsList items={order.items} />
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-zinc-600">
          {order
            ? `Demonstration payable total: ${formatINR(order.total)}`
            : "Tracking is limited to local demonstration orders."}
        </p>
      </Container>
    </>
  );
}
