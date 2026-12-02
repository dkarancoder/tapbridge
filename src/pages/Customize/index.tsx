import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  Info,
  MessageSquareText,
  QrCode,
  ShoppingBag,
  UploadCloud,
  X,
} from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { getProductBySlug, getPriceForQuantity, products } from "../../data/products";
import { designTemplates, getTemplateById } from "../../data/templates";
import { formatINR } from "../../utils/format";
import { resizeImage, validateImageFile } from "../../utils/files";
import {
  buildWhatsAppUrl,
  customizationEnquiryMessage,
  designApprovalEnquiryMessage,
} from "../../utils/whatsapp";
import {
  Breadcrumbs,
  Button,
  Container,
  FieldLabel,
  Input,
  PageHero,
  QuantitySelector,
  Reveal,
  Select,
  Textarea,
} from "../../components/common";
import { DesignPreview, isValidHttpUrl, QrCodeBlock } from "../../components/customization";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { cn } from "../../utils/cn";

const schema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(60, "Business name must be under 60 characters"),
  businessCategory: z.string().min(1, "Please select a business category"),
  reviewUrl: z
    .string()
    .trim()
    .min(1, "Google Review URL is required")
    .refine(isValidHttpUrl, "Enter a valid URL starting with http:// or https://"),
  productSlug: z.string().min(1, "Please select a product"),
  specialInstructions: z.string().max(500, "Keep instructions under 500 characters").optional(),
});

type FormValues = z.infer<typeof schema>;

const categories = [
  "Restaurant / Café",
  "Retail Store",
  "Salon / Spa",
  "Clinic / Healthcare",
  "Hotel / Hospitality",
  "Professional Services",
  "Education",
  "Automotive",
  "Other",
];

export default function CustomizePage() {
  useSeo(
    "Customize Your NFC + QR Product",
    "Customize your TapBridge NFC + QR product with your business name, logo, review link and template. Preview the design and generate a real QR code instantly.",
    "/customize"
  );
  const [searchParams] = useSearchParams();
  const initialProduct = getProductBySlug(searchParams.get("product") ?? "")
    ? searchParams.get("product")!
    : products[0].slug;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      businessName: "",
      businessCategory: "",
      reviewUrl: "",
      productSlug: initialProduct,
      specialInstructions: "",
    },
    mode: "onBlur",
  });

  const values = watch();
  const product = getProductBySlug(values.productSlug) ?? products[0];
  const [quantity, setQuantity] = useState(1);
  const [templateId, setTemplateId] = useState(designTemplates[0].id);
  const [logoDataUrl, setLogoDataUrl] = useState<string>();
  const [logoName, setLogoName] = useState<string>();
  const [designDataUrl, setDesignDataUrl] = useState<string>();
  const [designName, setDesignName] = useState<string>();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const price = useMemo(
    () => getPriceForQuantity(product, quantity),
    [product, quantity]
  );

  const handleFile = async (
    file: File | undefined,
    type: "logo" | "design"
  ) => {
    if (!file) return;
    const error = validateImageFile(file, 5);
    if (error) {
      showToast(error);
      return;
    }
    try {
      const dataUrl = await resizeImage(file, type === "logo" ? 300 : 800);
      if (type === "logo") {
        setLogoDataUrl(dataUrl);
        setLogoName(file.name);
      } else {
        setDesignDataUrl(dataUrl);
        setDesignName(file.name);
      }
      showToast(`${type === "logo" ? "Logo" : "Design"} loaded for preview.`);
    } catch {
      showToast("Unable to load that image. Please try another file.");
    }
  };

  const onSubmit = (data: FormValues) => {
    addItem(
      product,
      quantity,
      product.variations?.reduce<Record<string, string>>((acc, v) => {
        acc[v.id] = v.options[0];
        return acc;
      }, {}),
      {
        businessName: data.businessName.trim(),
        businessCategory: data.businessCategory,
        reviewUrl: data.reviewUrl.trim(),
        templateId,
        logoDataUrl,
        specialInstructions: data.specialInstructions?.trim() || undefined,
        designFileName: designName,
      }
    );
    showToast("Customized product added to your cart.");
  };

  const template = getTemplateById(templateId);
  const validReviewUrl = isValidHttpUrl(values.reviewUrl ?? "")
    ? values.reviewUrl
    : undefined;

  return (
    <>
      <PageHero
        eyebrow="Product Customization"
        title="Design your NFC + QR product"
        description="Add your business details, choose a template and preview the design instantly. A real QR code is generated from the review URL you provide."
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Customize" },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-8">
              <section className="surface rounded-3xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-white">
                  1. Business details
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <FieldLabel label="Business / Shop Name" htmlFor="businessName" required />
                    <Input
                      id="businessName"
                      placeholder="e.g. Sharma Electronics"
                      error={errors.businessName?.message}
                      {...register("businessName")}
                    />
                  </div>
                  <div>
                    <FieldLabel label="Business Category" htmlFor="businessCategory" required />
                    <Select
                      id="businessCategory"
                      error={errors.businessCategory?.message}
                      defaultValue=""
                      {...register("businessCategory")}
                    >
                      <option value="" disabled>
                        Select category
                      </option>
                      {categories.map((category) => (
                        <option key={category} value={category} className="bg-[#141418]">
                          {category}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <FieldLabel label="Product" htmlFor="productSlug" required />
                    <Select id="productSlug" {...register("productSlug")}>
                      {products.map((p) => (
                        <option key={p.id} value={p.slug} className="bg-[#141418]">
                          {p.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel
                      label="Google Review URL"
                      htmlFor="reviewUrl"
                      required
                      hint="The QR is generated from this URL"
                    />
                    <Input
                      id="reviewUrl"
                      type="url"
                      inputMode="url"
                      placeholder="https://g.page/r/your-review-link"
                      error={errors.reviewUrl?.message}
                      {...register("reviewUrl")}
                    />
                    <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      We validate URL format only. This does not guarantee that the
                      Google Review destination exists or belongs to your business.
                    </p>
                  </div>
                </div>
              </section>

              <section className="surface rounded-3xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-white">
                  2. Design options
                </h2>
                <div className="mt-6">
                  <FieldLabel label="Design Template" htmlFor="template" />
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" id="template">
                    {designTemplates.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTemplateId(t.id)}
                        aria-pressed={templateId === t.id}
                        className={cn(
                          "rounded-2xl border p-3 text-left transition",
                          templateId === t.id
                            ? "border-white/50 bg-white/[0.06]"
                            : "border-white/10 hover:border-white/25"
                        )}
                      >
                        <span
                          className="block h-14 rounded-xl border border-white/10"
                          style={{ background: t.background }}
                        />
                        <span className="mt-2.5 block text-xs font-medium text-white">
                          {t.name}
                        </span>
                        <span className="mt-0.5 block text-[10px] leading-tight text-zinc-500">
                          {t.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <FieldLabel label="Business Logo" htmlFor="logo" hint="Optional · max 5MB" />
                    <label
                      htmlFor="logo"
                      className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-6 text-center transition hover:border-white/30 hover:bg-white/[0.04]"
                    >
                      {logoDataUrl ? (
                        <img
                          src={logoDataUrl}
                          alt="Uploaded logo"
                          className="h-12 w-12 rounded-lg object-contain"
                        />
                      ) : (
                        <ImagePlus className="h-6 w-6 text-zinc-500" />
                      )}
                      <span className="mt-2 text-xs text-zinc-400">
                        {logoName ?? "Upload logo image"}
                      </span>
                    </label>
                    <input
                      id="logo"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleFile(e.target.files?.[0], "logo")}
                    />
                    {logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setLogoDataUrl(undefined);
                          setLogoName(undefined);
                        }}
                        className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white"
                      >
                        <X className="h-3 w-3" /> Remove logo
                      </button>
                    )}
                  </div>
                  <div>
                    <FieldLabel
                      label="Your Own Design"
                      htmlFor="design"
                      hint="Optional · preview only"
                    />
                    <label
                      htmlFor="design"
                      className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-6 text-center transition hover:border-white/30 hover:bg-white/[0.04]"
                    >
                      <UploadCloud className="h-6 w-6 text-zinc-500" />
                      <span className="mt-2 text-xs text-zinc-400">
                        {designName ?? "Upload design image"}
                      </span>
                    </label>
                    <input
                      id="design"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleFile(e.target.files?.[0], "design")}
                    />
                    {designDataUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setDesignDataUrl(undefined);
                          setDesignName(undefined);
                        }}
                        className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white"
                      >
                        <X className="h-3 w-3" /> Remove design
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <FieldLabel
                    label="Special Instructions"
                    htmlFor="specialInstructions"
                    hint="Optional · max 500 characters"
                  />
                  <Textarea
                    id="specialInstructions"
                    placeholder="Colours, placement, finishing or production notes for the TapBridge team..."
                    error={errors.specialInstructions?.message}
                    {...register("specialInstructions")}
                  />
                </div>
              </section>

              <section className="surface rounded-3xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-white">
                  3. Quantity &amp; price
                </h2>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <p className="text-sm text-zinc-400">{product.name}</p>
                    <p className="mt-1 text-2xl font-semibold text-white">
                      {formatINR(price)}
                    </p>
                    {product.isSamplePrice && (
                      <p className="mt-1 text-xs text-amber-200/80">
                        Sample price — final quote confirmed by TapBridge
                      </p>
                    )}
                  </div>
                  <QuantitySelector value={quantity} onChange={setQuantity} />
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button type="submit" size="lg" className="flex-1">
                    <ShoppingBag className="h-4 w-4" />
                    Add Customized Product to Cart
                  </Button>
                  <Button
                    href={buildWhatsAppUrl(
                      customizationEnquiryMessage({
                        productName: product.name,
                        businessName: values.businessName,
                        reviewUrl: values.reviewUrl,
                        templateName: template.name,
                      })
                    )}
                    external
                    variant="whatsapp"
                    size="lg"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    Discuss on WhatsApp
                  </Button>
                </div>
                <div className="mt-3 text-center">
                  <Button
                    href={buildWhatsAppUrl(designApprovalEnquiryMessage())}
                    external
                    variant="ghost"
                    size="sm"
                  >
                    <MessageSquareText className="h-3.5 w-3.5" />
                    Design approval enquiry
                  </Button>
                </div>
              </section>
            </div>
          </form>

          <div>
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="surface rounded-3xl p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Live preview</h2>
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      Updates instantly
                    </span>
                  </div>
                  <div className="mt-6 flex min-h-[340px] items-center justify-center rounded-2xl border border-white/8 bg-[#08080a] p-6">
                    <DesignPreview
                      product={product}
                      businessName={values.businessName}
                      logoDataUrl={logoDataUrl}
                      templateId={templateId}
                      reviewUrl={values.reviewUrl}
                      customDesignDataUrl={designDataUrl}
                    />
                  </div>
                  <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    Frontend preview only. Actual production artwork is prepared
                    manually by TapBridge and shared for approval before printing.
                    Physical NFC programming is also completed manually.
                  </p>
                </div>
              </Reveal>

              <Reveal className="mt-6" delay={80}>
                <div className="surface rounded-3xl p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <QrCode className="h-5 w-5 text-zinc-300" />
                    <h2 className="text-lg font-semibold text-white">
                      Your generated QR code
                    </h2>
                  </div>
                  {validReviewUrl ? (
                    <div className="mt-6 flex flex-col items-center">
                      <QrCodeBlock
                        value={validReviewUrl}
                        size={170}
                        downloadable
                        fileName={`tapbridge-qr-${(values.businessName || "business")
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")}.png`}
                      />
                      <p className="mt-4 break-all text-center text-xs text-zinc-500">
                        {validReviewUrl}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-10 text-center">
                      <QrCode className="mx-auto h-7 w-7 text-zinc-600" />
                      <p className="mt-3 text-sm text-zinc-500">
                        Enter a valid review URL above to generate a real QR code.
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>

              <p className="mt-6 text-center text-xs text-zinc-600">
                Want to order without customization?{" "}
                <Link to="/shop" className="text-zinc-300 underline underline-offset-4 hover:text-white">
                  Browse the shop
                </Link>
                <ArrowRight className="ml-1 inline h-3 w-3" />
              </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
