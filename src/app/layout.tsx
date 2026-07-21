import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "МеталлПоиск — Агрегатор металлопроката России",
  description:
    "Поиск металлопроката по ГОСТу, маркировке, характеристикам. Производители, цены, наличие.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
