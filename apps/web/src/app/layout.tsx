import "./globals.css";
import { ReactNode } from "react";
import { CartProvider } from "@/contexts/CartContext";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
