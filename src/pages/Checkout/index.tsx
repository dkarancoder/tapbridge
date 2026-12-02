import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Lock,
  ShoppingBag,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { useCart } from "../../context/CartContext";
import { generateReferenceId, saveDemoOrder } from "../../utils/orders";
import type { DemoOrder } from "../../types";
import {
  Breadcrumbs,
  Button,
  Container,
  EmptyState,
  FieldLabel,
  Input,
  PageHero,
  Select,
  Textarea,
} from "../../components/common";
import { OrderSummaryCard } from "../../components/checkout";
import { useToast } from "../../context/ToastContext";

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email address"),
  address: z.string().trim().min(8, "Please enter your complete shipping address").max(240),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().min(1, "Please select your state"),
  pincode: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit PIN code"),
  orderNotes: z.string().max(500).optional(),
});

type CheckoutValues = z.infer<typeof schema>;

export default function CheckoutPage() {
  useSeo(
    "Guest Checkout",
    "Complete your TapBridge guest checkout. This is a frontend-only demonstration — a local order reference is generated in your browser.",
    "/checkout"
  );
  const {
    items,
    subtotal,
    deliveryCharge,
    total,
    openCart,
    clearCart,
  } = useCart();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionLock = useRef(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  if (items.length === 0) {
    return (
      <>
        <PageHero
          eyebrow="Checkout"
          title="Guest checkout"
          description="No login or registration required."
        />
        <Container className="py-14">
          <EmptyState
            icon={<ShoppingBag className="h-6 w-6" />}
            title="Your cart is empty"
            description="Add a product to your cart before proceeding to checkout."
            action={<Button to="/shop">Explore Products</Button>}
          />
        </Container>
      </>
    );
  }

  const onSubmit = (data: CheckoutValues) => {
    if (submissionLock.current) return;
    submissionLock.current = true;
    setIsSubmitting(true);

    const referenceId = generateReferenceId();
    const order: DemoOrder = {
      referenceId,
      createdAt: new Date().toISOString(),
      customer: {
        name: data.name.trim(),
        mobile: data.mobile.trim(),
        email: data.email.trim(),
        address: data.address.trim(),
        city: data.city.trim(),
        state: data.state,
        pincode: data.pincode.trim(),
      },
      items: items.map((item) => ({ ...item })),
      subtotal,
      deliveryCharge,
      total,
      orderNotes: data.orderNotes?.trim() || undefined,
      status: "payment_pending",
    };

    try {
      saveDemoOrder(order);
      clearCart();
      navigate(`/payment-instructions?ref=${encodeURIComponent(referenceId)}`, {
        replace: true,
      });
    } catch {
      submissionLock.current = false;
      setIsSubmitting(false);
      showToast(
        "Unable to save the demo order in this browser. Check storage settings and try again."
      );
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Guest Checkout"
        title="Complete your order"
        description="No account needed. Enter your delivery details and review your order before generating a local demonstration reference."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Cart", to: "/shop" },
            { label: "Checkout" },
          ]}
        />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/5 px-5 py-4 text-sm leading-relaxed text-amber-100/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Frontend-only checkout:</strong> placing this order generates a
            local demonstration reference and saves it in this browser only. It is
            not sent to TapBridge or saved on a server. To place a real order,
            contact TapBridge on WhatsApp after checkout.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-8">
            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">
                Customer details
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel label="Full Name" htmlFor="name" required />
                  <Input
                    id="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    error={errors.name?.message}
                    {...register("name")}
                  />
                </div>
                <div>
                  <FieldLabel label="Mobile Number" htmlFor="mobile" required />
                  <Input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    error={errors.mobile?.message}
                    {...register("mobile")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel label="Email Address" htmlFor="email" required />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                </div>
              </div>
            </section>

            <section className="surface rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-white">
                Shipping address
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <FieldLabel label="Address" htmlFor="address" required />
                  <Textarea
                    id="address"
                    autoComplete="street-address"
                    placeholder="House / shop number, street, area, landmark"
                    error={errors.address?.message}
                    {...register("address")}
                  />
                </div>
                <div>
                  <FieldLabel label="City" htmlFor="city" required />
                  <Input
                    id="city"
                    autoComplete="address-level2"
                    placeholder="City"
                    error={errors.city?.message}
                    {...register("city")}
                  />
                </div>
                <div>
                  <FieldLabel label="PIN Code" htmlFor="pincode" required />
                  <Input
                    id="pincode"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    error={errors.pincode?.message}
                    {...register("pincode")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel label="State" htmlFor="state" required />
                  <Select
                    id="state"
                    autoComplete="address-level1"
                    defaultValue=""
                    error={errors.state?.message}
                    {...register("state")}
                  >
                    <option value="" disabled>
                      Select state / union territory
                    </option>
                    {indianStates.map((state) => (
                      <option key={state} value={state} className="bg-[#141418]">
                        {state}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel
                    label="Order Notes"
                    htmlFor="orderNotes"
                    hint="Optional"
                  />
                  <Textarea
                    id="orderNotes"
                    placeholder="Delivery notes or additional instructions"
                    error={errors.orderNotes?.message}
                    {...register("orderNotes")}
                  />
                </div>
              </div>
            </section>

            <div className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4 text-xs leading-relaxed text-zinc-500">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
              Your details stay in this browser's local storage for this demo. No
              payment gateway is integrated. The next step shows static UPI payment
              instructions and requires manual verification by TapBridge.
            </div>
          </div>

          <div>
            <div className="lg:sticky lg:top-28">
              <OrderSummaryCard
                items={items}
                subtotal={subtotal}
                deliveryCharge={deliveryCharge}
                total={total}
                action={
                  <div className="space-y-3">
                    <Button
                      type="submit"
                      size="lg"
                      fullWidth
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Generating reference…" : "Place Demo Order"}
                      {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      fullWidth
                      onClick={openCart}
                    >
                      Edit Cart
                    </Button>
                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-600">
                      <CheckCircle2 className="h-3 w-3" />
                      Repeated submissions are prevented
                    </p>
                  </div>
                }
              />
            </div>
          </div>
        </form>
      </Container>
    </>
  );
}
