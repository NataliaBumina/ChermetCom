"use client";

interface StatsBarProps {
  total: number;
  totalOffers: number;
  uniqueManufacturers: number;
  query: string;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export function StatsBar({
  total,
  totalOffers,
  uniqueManufacturers,
  query,
  sortBy,
  onSortChange,
}: StatsBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 bg-white rounded-xl p-4 shadow-sm border border-slate-200">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-slate-700 font-semibold">
          Найдено: <span className="text-blue-700">{total}</span>{" "}
          {total === 1 ? "позиция" : total < 5 ? "позиции" : "позиций"}
        </span>
        {query && (
          <span className="text-steel-500">
            по запросу &laquo;<span className="text-steel-700">{query}</span>&raquo;
          </span>
        )}
        <span className="text-steel-400">•</span>
        <span className="text-steel-500">
          🏭 {uniqueManufacturers}{" "}
          {uniqueManufacturers === 1
            ? "производитель"
            : uniqueManufacturers < 5
            ? "производителя"
            : "производителей"}
        </span>
        <span className="text-steel-400">•</span>
        <span className="text-steel-500">
          📋 {totalOffers}{" "}
          {totalOffers === 1
            ? "предложение"
            : totalOffers < 5
            ? "предложения"
            : "предложений"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-steel-500">Сортировка:</span>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="text-sm bg-steel-50 border border-steel-200 text-steel-700 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option value="relevance">По релевантности</option>
          <option value="price_asc">Цена ↑</option>
          <option value="price_desc">Цена ↓</option>
        </select>
      </div>
    </div>
  );
}
