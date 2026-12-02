import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRight, MessageSquareText, ShoppingBag, Zap } from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import {
  getProductBySlug,
  getPriceForQuantity,
  products,
} from "../../data/products";
import { formatINR } from "../../utils/format";
import { buildWhatsAppUrl, productEnquiryMessage } from "../../utils/whatsapp";
import {
  Breadcrumbs,
  Button,
  Container,
  QuantitySelector,
  Reveal,
  SectionHeading,
} from "../../components/common";
import {
  AvailabilityBadge,
  PriceTierTable,
  ProductCard,
  ProductGallery,
  ProductHighlights,
  SamplePriceNote,
} from "../../components/products";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import NotFoundPage from "../NotFound";

export default function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const navigate = useNavigate();
  const { addItem, closeCart } = useCart();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [variations, setVariations] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    product?.variations?.forEach((v) => {
      initial[v.id] = v.options[0];
    });
    return initial;
  });

  const price = useMemo(
    () => (product ? getPriceForQuantity(product, quantity) : 0),
    [product, quantity]
  );

  useSeo(
    product ? product.name : "Product Not Found",
    product?.shortDescription ?? "TapBridge product details",
    product ? `/product/${product.slug}` : "/shop"
  );

  if (!product) return <NotFoundPage />;

  const related = products.filter((p) => p.id !== product.id);

  const handleAdd = () => {
    addItem(product, quantity, variations);
    showToast(`${product.name} added to your cart.`);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, variations);
    closeCart();
    navigate("/checkout");
  };

  return (
    <>
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/shop" },
            { label: product.name },
          ]}
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <ProductGallery product={product} />
          </Reveal>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <AvailabilityBadge product={product} />
              {product.badge && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  {product.badge}
                </span>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-zinc-500">
              {product.tagline}
            </p>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              {product.description}
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-white">
                {formatINR(price)}
              </span>
              <span className="text-sm text-zinc-500">
                for {quantity} {quantity === 1 ? "piece" : "pieces"}
              </span>
            </div>
            {product.isSamplePrice && (
              <div className="mt-4">
                <SamplePriceNote />
              </div>
            )}

            <div className="mt-7">
              <p className="mb-3 text-sm font-medium text-zinc-200">Quantity pricing</p>
              <PriceTierTable
                product={product}
                selectedQuantity={quantity}
                onSelect={setQuantity}
              />
              <p className="mt-2 text-xs text-zinc-600">
                Need a custom quantity? Use the selector below. Pricing for
                non-tier quantities is calculated from the base rate.
              </p>
            </div>

            {product.variations?.map((variation) => (
              <div key={variation.id} className="mt-6">
                <p className="mb-3 text-sm font-medium text-zinc-200">
                  {variation.name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {variation.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setVariations((prev) => ({ ...prev, [variation.id]: option }))
                      }
                      className={`rounded-full border px-4 py-2 text-xs transition ${
                        variations[variation.id] === option
                          ? "border-white/50 bg-white/10 text-white"
                          : "border-white/10 text-zinc-400 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <span className="text-xs text-zinc-500">
                Max 50 units per order line
              </span>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Button onClick={handleAdd} size="lg">
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </Button>
              <Button onClick={handleBuyNow} variant="secondary" size="lg">
                <Zap className="h-4 w-4" />
                Buy Now
              </Button>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Button to={`/customize?product=${product.slug}`} variant="outline">
                Customize Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={buildWhatsAppUrl(
                  productEnquiryMessage(product.name, quantity)
                )}
                external
                variant="ghost"
              >
                <MessageSquareText className="h-4 w-4" />
                Product Enquiry
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-xl font-semibold text-white">Product benefits</h2>
            <div className="mt-6">
              <ProductHighlights items={product.features} />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="text-xl font-semibold text-white">Specifications</h2>
            <dl className="mt-6 divide-y divide-white/8 rounded-2xl border border-white/8">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="flex gap-4 px-5 py-4 text-sm">
                  <dt className="w-32 shrink-0 text-zinc-500">{spec.label}</dt>
                  <dd className="text-zinc-200">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="You May Also Like"
              title="Complete your review setup"
            />
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
