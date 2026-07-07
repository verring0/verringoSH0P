import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "VERRINGO SHOP | Заказ дизайна",
  description: "Закажите уникальный дизайн в VERRINGO SHOP: логотипы, фирменный стиль, веб-дизайн и многое другое. Назови свою цену!",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-[#0a0a0f] text-white antialiased">{children}</body>
    </html>
  );
}
