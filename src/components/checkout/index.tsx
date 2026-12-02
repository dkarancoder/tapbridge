import type { CartItem } from "../../types";
import { getProductById } from "../../data/products";
import { getPriceForQuantity } from "../../data/products";
import { formatINR } from "../../utils/format";
import { getTemplateById } from "../../data/templates";

export const OrderItemsList = ({ items }: { items: CartItem[] }) => (
  <ul className="divide-y divide-white/8">
    {items.map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      const lineTotal = getPriceForQuantity(product, item.quantity);
      return (
        <li key={item.cartItemId} className="flex gap-4 py-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-16 w-16 shrink-0 rounded-xl object-cover"
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-white">{product.name}</p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Qty {item.quantity}
                  {item.selectedVariations &&
                    Object.entries(item.selectedVariations).map(
                      ([key, value]) => ` · ${key}: ${value}`
                    )}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-white">
                {formatINR(lineTotal)}
              </span>
            </div>
            {item.customization && (
              <div className="mt-2 space-y-0.5 text-xs text-zinc-500">
                {item.customization.businessName && (
                  <p>Business: {item.customization.businessName}</p>
                )}
                {item.customization.templateId && (
                  <p>
                    Template: {getTemplateById(item.customization.templateId).name}
                  </p>
                )}
                {item.customization.reviewUrl && (
                  <p className="truncate">Review URL: {item.customization.reviewUrl}</p>
                )}
                {item.customization.specialInstructions && (
                  <p className="line-clamp-2">
                    Notes: {item.customization.specialInstructions}
                  </p>
                )}
                {item.customization.designFileName && (
                  <p>Design file (local preview): {item.customization.designFileName}</p>
                )}
              </div>
            )}
          </div>
        </li>
      );
    })}
  </ul>
);

export const OrderTotals = ({
  subtotal,
  deliveryCharge,
  total,
}: {
  subtotal: number;
  deliveryCharge: number;
  total: number;
}) => (
  <dl className="space-y-3 text-sm">
    <div className="flex justify-between text-zinc-400">
      <dt>Product subtotal</dt>
      <dd className="text-zinc-200">{formatINR(subtotal)}</dd>
    </div>
    <div className="flex justify-between text-zinc-400">
      <dt>Delivery charges</dt>
      <dd className="text-zinc-200">
        {deliveryCharge === 0 ? "Free" : formatINR(deliveryCharge)}
      </dd>
    </div>
    <div className="flex justify-between border-t border-white/8 pt-3 text-base font-semibold text-white">
      <dt>Final payable amount</dt>
      <dd>{formatINR(total)}</dd>
    </div>
  </dl>
);

export const OrderSummaryCard = ({
  items,
  subtotal,
  deliveryCharge,
  total,
  action,
}: {
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  action?: React.ReactNode;
}) => (
  <div className="surface rounded-3xl p-6 sm:p-7">
    <h2 className="text-lg font-semibold text-white">Order summary</h2>
    <OrderItemsList items={items} />
    <div className="mt-4 border-t border-white/8 pt-5">
      <OrderTotals subtotal={subtotal} deliveryCharge={deliveryCharge} total={total} />
    </div>
    {action && <div className="mt-5">{action}</div>}
  </div>
);