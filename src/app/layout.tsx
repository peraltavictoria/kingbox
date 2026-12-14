import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Big_Shoulders, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const fuenteTexto = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fuenteMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fuenteTitulos = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "King Boxing",
  description:
    "Club de kickboxing. Conocé las clases, los horarios y sumate a King Boxing.",
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es-AR"
      className={`${fuenteTexto.variable} ${fuenteMono.variable} ${fuenteTitulos.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
