"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";
import { Header } from "@/components/Header";
import { StatsBar } from "@/components/StatsBar";

export interface Offer {
  offerId: number;
  manufacturerId: number;
  manufacturerName: string;
  shortName: string;
  city: string;
  region: string;
  website: string;
  phone: string;
  email: string;
  description?: string;
  price: string;
  priceUnit: string;
  inStock: boolean;
  quantity: string;
  deliveryDays: number;
  minOrder: string;
}

export interface Product {
  id: number;
  name: string;
  fullName: string;
  gost: string;
  steelGrade: string;
  dimensions: string;
  weight: string;
  unit: string;
  characteristics: string | Record<string, string>;
  categoryName: string;
  categoryIcon: string;
  categorySlug: string;
  offers: Offer[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Load categories on mount
  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => {});
  }, []);

  const doSearch = useCallback(
    async (q: string, catId: number | null, sort: string) => {
      if (!q.trim() && catId === null) {
        setResults([]);
        setHasSearched(false);
        return;
      }
      setLoading(true);
      setHasSearched(true);
      setSearchedQuery(q);
      try {
        const params = new URLSearchParams();
        if (q.trim()) params.set("q", q.trim());
        if (catId !== null) params.set("category", String(catId));
        params.set("sort", sort);

        const res = await fetch(`/api/search?${params}`);
        const data = await res.json();
        setResults(data.products || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSearch = (q: string) => {
    setQuery(q);
    doSearch(q, selectedCategory, sortBy);
  };

  const handleCategorySelect = (catId: number | null) => {
    setSelectedCategory(catId);
    doSearch(query, catId, sortBy);
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    doSearch(query, selectedCategory, sort);
  };

  const totalOffers = results.reduce(
    (acc, p) =>
      acc + (Array.isArray(p.offers) ? p.offers.filter((o) => o.offerId).length : 0),
    0
  );

  const uniqueManufacturers = new Set(
    results.flatMap((p) =>
      Array.isArray(p.offers)
        ? p.offers.filter((o) => o.manufacturerId).map((o) => o.manufacturerId)
        : []
    )
  ).size;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero / Search Section */}
        <section className="bg-gradient-to-br from-steel-900 via-steel-800 to-steel-700 text-white">
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-5xl font-bold mb-3 tracking-tight">
                🔍 Поиск металлопроката
              </h1>
              <p className="text-steel-200 text-lg md:text-xl max-w-2xl mx-auto">
                Введите наименование, ГОСТ, марку стали или характеристику — найдём
                продукцию и производителей по всей России
              </p>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              onSearch={handleSearch}
            />

            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {[
                "арматура А500С",
                "ГОСТ 19903",
                "лист горячекатаный",
                "12Х18Н10Т",
                "двутавр",
                "труба бесшовная",
                "швеллер",
              ].map((hint) => (
                <button
                  key={hint}
                  onClick={() => handleSearch(hint)}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-sm text-steel-100 transition-colors border border-white/10"
                >
                  {hint}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-slate-200 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4">
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={handleCategorySelect}
            />
          </div>
        </section>

        {/* Results */}
        <section className="max-w-6xl mx-auto px-4 py-6">
          {hasSearched && (
            <StatsBar
              total={results.length}
              totalOffers={totalOffers}
              uniqueManufacturers={uniqueManufacturers}
              query={searchedQuery}
              sortBy={sortBy}
              onSortChange={handleSortChange}
            />
          )}

          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-steel-300 border-t-steel-700 rounded-full animate-spin"></div>
                <span className="text-steel-500 text-sm">Поиск продукции...</span>
              </div>
            </div>
          )}

          {!loading && hasSearched && results.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔎</div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">
                Ничего не найдено
              </h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Попробуйте изменить запрос или выбрать другую категорию. Например:
                &laquo;лист горячекатаный&raquo;, &laquo;ГОСТ 19903&raquo;, &laquo;арматура&raquo;
              </p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="space-y-4">
              {results.map((product, idx) => (
                <div
                  key={product.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <ProductCard
                    product={product}
                    onSelect={() => setSelectedProduct(product)}
                  />
                </div>
              ))}
            </div>
          )}

          {!hasSearched && !loading && (
            <div className="text-center py-16">
              <div className="text-7xl mb-6">🏗️</div>
              <h2 className="text-2xl font-bold text-slate-700 mb-3">
                Агрегатор металлопроката России
              </h2>
              <p className="text-slate-500 max-w-lg mx-auto mb-8">
                Ищите продукцию по наименованию, ГОСТу, марке стали или размерам.
                Сравнивайте цены и выбирайте лучших производителей.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                  <div className="text-3xl mb-2">🔍</div>
                  <h3 className="font-semibold text-slate-700 mb-1">Умный поиск</h3>
                  <p className="text-sm text-slate-500">
                    По ГОСТу, марке стали, размерам, наименованию
                  </p>
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                  <div className="text-3xl mb-2">🏭</div>
                  <h3 className="font-semibold text-slate-700 mb-1">Производители</h3>
                  <p className="text-sm text-slate-500">
                    Контакты, города, сроки поставки
                  </p>
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                  <div className="text-3xl mb-2">💰</div>
                  <h3 className="font-semibold text-slate-700 mb-1">Сравнение цен</h3>
                  <p className="text-sm text-slate-500">
                    Актуальные цены от разных поставщиков
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-steel-900 text-steel-300 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm">
          <p className="mb-2">
            МеталлПоиск — агрегатор информации о металлопрокате российских производителей
          </p>
          <p className="text-steel-500">
            Данные носят информационный характер. Уточняйте цены и наличие у производителей.
          </p>
        </div>
      </footer>

      {/* Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
