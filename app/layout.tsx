import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DOMINO sp. z o.o. — Sprawdzona Księgowość",
  description:
    "Biuro Rachunkowe DOMINO — wieloletnie doświadczenie w obsłudze małych i średnich firm. Księgowość, kadry, fundusze europejskie, ubezpieczenia.",
  keywords: [
    "biuro rachunkowe",
    "księgowość",
    "Bydgoszcz",
    "DOMINO",
    "KPiR",
    "kadry",
    "fundusze europejskie",
  ],
  openGraph: {
    title: "DOMINO sp. z o.o. — Sprawdzona Księgowość",
    description:
      "Biuro Rachunkowe DOMINO — wieloletnie doświadczenie w obsłudze małych i średnich firm.",
    type: "website",
    locale: "pl_PL",
    url: "https://abc-uslugi.pl",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
