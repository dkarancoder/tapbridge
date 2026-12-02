import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import type { Product } from "../../types";
import { formatINR } from "../../utils/format";
import { Badge, Button } from "../common";
import { cn } from "../../utils/cn";

export const ProductCard = ({ product }: { product: Product }) => (
  <article className="surface surface-hover group flex h-full flex-col overflow-hidden rounded-3xl">
    <Link
      to={`/product/${product.slug}`}
      className="relative block aspect-[4/3] overflow-hidden bg-[#0b0b0e]"
      aria-label={`View ${product.name}`}
    >
      <img
        src={product.images[0]}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      {product.badge && (
        <Badge className="absolute left-4 top-4 border-white/20 bg-black/50 backdrop-blur">
          {product.badge}
        </Badge>
      )}
      <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
        {product.tagline}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-white">
        <Link to={`/product/${product.slug}`} className="transition hover:text-zinc-300">
          {product.name}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
        {product.shortDescription}
      </p>
      <div className="mt-5 flex items-baseline gap-2">
        <span className="text-lg font-semibold text-white">
          {formatINR(product.startingPrice)}
        </span>
        <span className="text-xs text-zinc-500">
          {product.isSamplePrice ? "sample price" : "onwards"}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Button to={`/product/${product.slug}`} variant="secondary" size="sm">
          View Details
        </Button>
        <Button to={`/customize?product=${product.slug}`} size="sm">
          Customize Now
        </Button>
      </div>
    </div>
  </article>
);

export const ProductGallery = ({ product }: { product: Product }) => {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  return (
    <div>
      <div className="group relative aspect-square overflow-hidden rounded-3xl border border-white/8 bg-[#0b0b0e]">
        {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
        <img
          key={product.images[active]}
          src={product.images[active]}
          alt={`${product.name} — view ${active + 1}`}
          onLoad={() => setLoaded(true)}
          className={cn(
            "h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.04]",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {product.badge && (
          <Badge className="absolute left-5 top-5 border-white/20 bg-black/50 backdrop-blur">
            {product.badge}
          </Badge>
        )}
      </div>
      {product.images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {product.images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => {
                if (index === active) return;
                setLoaded(false);
                setActive(index);
              }}
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              className={cn(
                "aspect-square overflow-hidden rounded-xl border transition",
                active === index
                  ? "border-white/60"
                  : "border-white/10 opacity-60 hover:opacity-100"
              )}
            >
              <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const PriceTierTable = ({
  product,
  selectedQuantity,
  onSelect,
}: {
  product: Product;
  selectedQuantity?: number;
  onSelect?: (quantity: number) => void;
}) => (
  <div className="overflow-hidden rounded-2xl border border-white/8">
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-white/8 bg-white/[0.03] text-xs uppercase tracking-[0.16em] text-zinc-500">
          <th className="px-5 py-3.5 font-medium">Quantity</th>
          <th className="px-5 py-3.5 font-medium">Price</th>
          <th className="px-5 py-3.5 text-right font-medium">Per unit</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-white/6">
        {product.priceTiers.map((tier) => {
          const selected = selectedQuantity === tier.quantity;
          return (
            <tr
              key={tier.quantity}
              onClick={() => onSelect?.(tier.quantity)}
              className={cn(
                "transition",
                onSelect && "cursor-pointer hover:bg-white/[0.03]",
                selected && "bg-white/[0.05]"
              )}
            >
              <td className="px-5 py-4">
                <span className="flex items-center gap-2.5 text-zinc-200">
                  {onSelect && (
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full border",
                        selected ? "border-white bg-white" : "border-white/25"
                      )}
                    >
                      {selected && <Check className="h-3 w-3 text-black" />}
                    </span>
                  )}
                  {tier.quantity} {tier.quantity === 1 ? "Piece" : "Pieces"}
                  {tier.label && (
                    <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-amber-200">
                      {tier.label}
                    </span>
                  )}
                </span>
              </td>
              <td className="px-5 py-4 font-semibold text-white">
                {formatINR(tier.price)}
              </td>
              <td className="px-5 py-4 text-right text-zinc-400">
                {formatINR(Math.round(tier.price / tier.quantity))}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export const AvailabilityBadge = ({ product }: { product: Product }) => (
  <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
    <span
      className={cn(
        "h-1.5 w-1.5 rounded-full",
        product.availability === "in_stock" ? "bg-emerald-400" : "bg-amber-300"
      )}
    />
    {product.availability === "in_stock" ? "In stock" : "Made to order"}
  </span>
);

export const ProductHighlights = ({ items }: { items: string[] }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5">
          <Check className="h-3 w-3 text-white" />
        </span>
        {item}
      </li>
    ))}
  </ul>
);

export const SamplePriceNote = () => (
  <p className="flex items-start gap-2 rounded-xl border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
    This is a configurable sample price. Final pricing will be confirmed by
    TapBridge after reviewing your customization requirements.
  </p>
);