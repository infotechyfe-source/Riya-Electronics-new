import type { Metadata } from "next";
import "./globals.css";

import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";

import LayoutWrapper from "@/components/LayoutWrapper";

export const metadata: Metadata = {
  title: "Riya Electronics",
  description: "Best electronics store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">

        <AuthProvider>
          <CartProvider>

            <LayoutWrapper>
              {children}
            </LayoutWrapper>

          </CartProvider>
        </AuthProvider>

      </body>
    </html>
  );
}