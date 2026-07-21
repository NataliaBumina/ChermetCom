"use client";

import { useEffect } from "react";
import type { Product, Offer } from "@/app/page";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

function formatPrice(price: string | null | undefined): string {
  if (!price) return "—";
  const num = Number(price);
  if (isNaN(num)) return price;
  return num.toLocaleString("ru-RU") + " ₽";
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const validOffers: Offer[] = Array.isArray(product.offers)
    ? product.offers.filter((o) => o && o.offerId)
    : [];

  const chars =
    typeof product.characteristics === "string"
      ? (() => {
          try {
            return JSON.parse(product.characteristics) as Record<string, string>;
          } catch {
            return {} as Record<string, string>;
          }
        })()
      : (product.characteristics || {}) as Record<string, string>;

  const charLabels: Record<string, string> = {
    thickness: "Толщина",
    width: "Ширина",
    length: "Длина",
    type: "Тип",
    diameter: "Диаметр",
    class: "Класс",
    profile: "Профиль",
    height: "Высота",
    side: "Сторона",
    wallThickness: "Толщина стенки",
    outerDiameter: "Наружный диаметр",
    nominalBore: "Условный проход",
    number: "Номер",
    flangeWidth: "Ширина полки",
    webThickness: "Толщина стенки",
    largeFlange: "Большая полка",
    smallFlange: "Малая полка",
    coating: "Покрытие",
    pattern: "Рисунок",
    construction: "Конструкция",
    breakingForce: "Разрывное усилие",
    cellSize: "Размер ячейки",
    wireDiameter: "Диаметр проволоки",
    cardSize: "Размер карты",
    material: "Материал",
    size: "Размер",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 rounded-t-2xl p-5 flex items-start justify-between z-10">
          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{product.categoryIcon}</span>
              <span className="text-xs font-medium text-steel-500 bg-steel-50 px-2 py-0.5 rounded-full">
                {product.categoryName}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              {product.fullName || product.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Product Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Details */}
            <div className="space-y-3">
              <h3 className="font-semibold text-steel-800 text-sm uppercase tracking-wider">
                Основные данные
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 space-y-2.5">
                {product.gost && (
                  <div className="flex justify-between">
                    <span className="text-sm text-steel-500">ГОСТ</span>
                    <span className="text-sm font-medium text-blue-700">
                      {product.gost}
                    </span>
                  </div>
                )}
                {product.steelGrade && (
                  <div className="flex justify-between">
                    <span className="text-sm text-steel-500">Марка стали</span>
                    <span className="text-sm font-medium text-amber-700">
                      {product.steelGrade}
                    </span>
                  </div>
                )}
                {product.dimensions && (
                  <div className="flex justify-between">
                    <span className="text-sm text-steel-500">Размеры</span>
                    <span className="text-sm font-medium text-slate-700">
                      {product.dimensions}
                    </span>
                  </div>
                )}
                {product.weight && (
                  <div className="flex justify-between">
                    <span className="text-sm text-steel-500">Масса</span>
                    <span className="text-sm font-medium text-slate-700">
                      {Number(product.weight).toFixed(3)} кг/м
                    </span>
                  </div>
                )}
                {product.unit && (
                  <div className="flex justify-between">
                    <span className="text-sm text-steel-500">Ед. измерения</span>
                    <span className="text-sm font-medium text-slate-700">
                      {product.unit}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Characteristics */}
            {Object.keys(chars).length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold text-steel-800 text-sm uppercase tracking-wider">
                  Характеристики
                </h3>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2.5">
                  {Object.entries(chars).map(([key, val]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-sm text-steel-500">
                        {charLabels[key] || key}
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {String(val)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Offers / Manufacturers */}
          <div>
            <h3 className="font-semibold text-steel-800 text-sm uppercase tracking-wider mb-3">
              🏭 Производители и цены ({validOffers.length})
            </h3>
            <div className="space-y-3">
              {validOffers.map((offer, idx) => (
                <div
                  key={offer.offerId}
                  className="bg-white border border-slate-200 rounded-xl p-4 hover:border-steel-300 transition-colors animate-fade-in"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-steel-800 text-base">
                        {offer.shortName || offer.manufacturerName}
                      </h4>
                      <p className="text-sm text-steel-500 mb-2">
                        📍 {offer.city}
                        {offer.region && offer.region !== offer.city
                          ? `, ${offer.region}`
                          : ""}
                      </p>

                      <div className="flex flex-wrap gap-2 text-xs">
                        {offer.inStock ? (
                          <span className="px-2 py-1 bg-green-50 text-green-700 rounded-lg font-medium">
                            ✅ В наличии
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-orange-50 text-orange-600 rounded-lg font-medium">
                            ⏳ Под заказ
                          </span>
                        )}
                        {offer.quantity && (
                          <span className="px-2 py-1 bg-slate-100 text-steel-600 rounded-lg">
                            📦 {offer.quantity}
                          </span>
                        )}
                        {offer.deliveryDays && (
                          <span className="px-2 py-1 bg-slate-100 text-steel-600 rounded-lg">
                            🚚 {offer.deliveryDays}{" "}
                            {offer.deliveryDays === 1
                              ? "день"
                              : offer.deliveryDays < 5
                              ? "дня"
                              : "дней"}
                          </span>
                        )}
                        {offer.minOrder && (
                          <span className="px-2 py-1 bg-slate-100 text-steel-600 rounded-lg">
                            📏 от {offer.minOrder}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xl font-bold text-green-700">
                        {formatPrice(offer.price)}
                      </div>
                      <div className="text-xs text-steel-500">{offer.priceUnit}</div>
                    </div>
                  </div>

                  {/* Contact info */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs text-steel-500">
                    {offer.phone && (
                      <a
                        href={`tel:${offer.phone}`}
                        className="hover:text-blue-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        📞 {offer.phone}
                      </a>
                    )}
                    {offer.email && (
                      <a
                        href={`mailto:${offer.email}`}
                        className="hover:text-blue-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        ✉️ {offer.email}
                      </a>
                    )}
                    {offer.website && (
                      <a
                        href={offer.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        🌐 {offer.website.replace(/^https?:\/\//, "")}
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {validOffers.length === 0 && (
                <div className="text-center py-8 text-steel-500">
                  Нет предложений от производителей
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
