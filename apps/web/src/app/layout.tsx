import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";

import { CartProvider } from "@/components/providers/CartProvider";

import { AppChrome } from "./app-chrome";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://klimat72.ru"),
  title: {
    default: "Klimat72 — кондиционеры с монтажом в Тюмени",
    template: "%s | Klimat72"
  },
  description:
    "Интернет-магазин кондиционеров Klimat72: подбор, продажа, доставка и монтаж климатической техники в Тюмени."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <CartProvider>
            <AppChrome>{children}</AppChrome>
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
