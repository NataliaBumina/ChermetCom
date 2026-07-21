"use client";

export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚙️</span>
          <div>
            <h1 className="text-lg font-bold text-steel-900 leading-tight">
              МеталлПоиск
            </h1>
            <p className="text-xs text-steel-500 leading-tight hidden sm:block">
              Агрегатор металлопроката
            </p>
          </div>
        </div>
        <nav className="flex items-center gap-4 text-sm text-steel-600">
          <span className="hidden md:inline px-3 py-1.5 bg-steel-50 rounded-lg text-steel-700 font-medium">
            🇷🇺 Россия
          </span>
        </nav>
      </div>
    </header>
  );
}
