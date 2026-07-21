"use client";

import type { Product, Offer } from "@/app/page";

interface ProductCardProps {
  product: Product;
  onSelect: () => void;
}

function formatPrice(price: string | null | undefined): string {
  if (!price) return "—";
  const num = Number(price);
  if (isNaN(num)) return price;
  return num.toLocaleString("ru-RU") + " ₽";
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const validOffers: Offer[] = Array.isArray(product.offers)
    ? product.offers.filter((o) => o && o.offerId)
    : [];

  const minPrice = validOffers.reduce((min, o) => {
    const p = Number(o.price);
    return !isNaN(p) && (min === null || p < min) ? p : min;
  }, null as number | null);

  const maxPrice = validOffers.reduce((max, o) => {
    const p = Number(o.price);
    return !isNaN(p) && (max === null || p > max) ? p : max;
  }, null as number | null);

  const inStockCount = validOffers.filter((o) => o.inStock).length;

  const chars =
    typeof product.characteristics === "string"
      ? (() => {
          try {
            return JSON.parse(product.characteristics);
          } catch {
            return {};
          }
        })()
      : product.characteristics || {};

  return (
    <div
      onClick={onSelect}
      className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-steel-300 transition-all cursor-pointer group"
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{product.categoryIcon}</span>
              <span className="text-xs font-medium text-steel-500 bg-steel-50 px-2 py-0.5 rounded-full">
                {product.categoryName}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
              {product.fullName || product.name}
            </h3>
          </div>
          <div className="text-right shrink-0">
            {minPrice !== null && (
              <div className="text-lg font-bold text-green-700">
                {minPrice === maxPrice
                  ? formatPrice(String(minPrice))
                  : `от ${formatPrice(String(minPrice))}`}
              </div>
            )}
            <div className="text-xs text-steel-500">
              {product.unit ? `за ${product.unit}` : ""}
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {product.gost && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg">
              📋 {product.gost}
            </span>
          )}
          {product.steelGrade && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-lg">
              🔬 {product.steelGrade}
            </span>
          )}
          {product.dimensions && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-lg">
              📐 {product.dimensions}
            </span>
          )}
          {product.weight && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-lg">
              ⚖️ {Number(product.weight).toFixed(3)} кг/м
            </span>
          )}
        </div>

        {/* Characteristics */}
        {Object.keys(chars).length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-steel-500 mb-4">
            {Object.entries(chars)
              .slice(0, 4)
              .map(([key, val]) => (
                <span key={key}>
                  <span className="text-steel-400">{key}:</span>{" "}
                  <span className="text-steel-700">{String(val)}</span>
                </span>
              ))}
          </div>
        )}

        {/* Offers summary */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-steel-600">
              🏭{" "}
              <span className="font-medium">
                {validOffers.length}{" "}
                {validOffers.length === 1
                  ? "производитель"
                  : validOffers.length < 5
                  ? "производителя"
                  : "производителей"}
              </span>
            </span>
            {inStockCount > 0 && (
              <span className="text-green-600">
                ✅ В наличии у {inStockCount}
              </span>
            )}
          </div>
          <span className="text-sm text-blue-600 group-hover:text-blue-700 font-medium flex items-center gap-1">
            Подробнее
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
