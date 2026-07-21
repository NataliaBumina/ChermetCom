"use client";

import type { Category } from "@/app/page";

interface CategoryFilterProps {
  categories: Category[];
  selected: number | null;
  onSelect: (id: number | null) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar">
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
          selected === null
            ? "bg-steel-800 text-white shadow-md"
            : "bg-steel-50 text-steel-600 hover:bg-steel-100"
        }`}
      >
        Все категории
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id === selected ? null : cat.id)}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
            selected === cat.id
              ? "bg-steel-800 text-white shadow-md"
              : "bg-steel-50 text-steel-600 hover:bg-steel-100"
          }`}
        >
          <span>{cat.icon}</span>
          <span>{cat.name}</span>
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              selected === cat.id
                ? "bg-white/20 text-white"
                : "bg-steel-200 text-steel-600"
            }`}
          >
            {cat.productCount}
          </span>
        </button>
      ))}
    </div>
  );
}
