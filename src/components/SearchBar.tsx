"use client";

import { useState, useEffect, useRef } from "react";

interface Suggestion {
  id: number;
  name: string;
  fullName: string;
  gost: string;
  steelGrade: string;
  dimensions: string;
  categoryName: string;
  categoryIcon: string;
}

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (query: string) => void;
}

export function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Fetch suggestions with debounce
  useEffect(() => {
    if (value.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(value)}`);
        const data = await res.json();
        setSuggestions(data.suggestions || []);
        setShowSuggestions(true);
        setHighlightIdx(-1);
      } catch {
        setSuggestions([]);
      }
    }, 200);

    return () => clearTimeout(debounceRef.current);
  }, [value]);

  // Close suggestions on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (highlightIdx >= 0 && suggestions[highlightIdx]) {
        const s = suggestions[highlightIdx];
        const q = s.fullName || s.name;
        onChange(q);
        onSearch(q);
      } else {
        onSearch(value);
      }
      setShowSuggestions(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (s: Suggestion) => {
    const q = s.name;
    onChange(q);
    onSearch(q);
    setShowSuggestions(false);
  };

  return (
    <div ref={containerRef} className="relative max-w-3xl mx-auto">
      <div className="flex bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-white/20 focus-within:border-blue-300 transition-colors">
        <div className="flex items-center pl-5 text-steel-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder="Наименование, ГОСТ, марка стали, размер..."
          className="flex-1 py-4 px-4 text-lg text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
        />
        <button
          onClick={() => {
            onSearch(value);
            setShowSuggestions(false);
          }}
          className="px-6 md:px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors text-lg"
        >
          Найти
        </button>
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-slide-in">
          <div className="py-1">
            {suggestions.map((s, idx) => (
              <button
                key={`${s.id}-${idx}`}
                onClick={() => handleSuggestionClick(s)}
                onMouseEnter={() => setHighlightIdx(idx)}
                className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                  idx === highlightIdx ? "bg-blue-50" : "hover:bg-slate-50"
                }`}
              >
                <span className="text-xl mt-0.5 shrink-0">{s.categoryIcon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-800 truncate">
                    {s.name}
                    {s.dimensions && (
                      <span className="text-steel-500 font-normal ml-2">
                        {s.dimensions}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-slate-500 flex gap-3 mt-0.5">
                    {s.gost && <span>{s.gost}</span>}
                    {s.steelGrade && (
                      <span className="text-steel-600">⬤ {s.steelGrade}</span>
                    )}
                    <span className="text-steel-400">{s.categoryName}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
