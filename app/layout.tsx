import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Azure Waves Investments | Building Enduring Value",
  description:
    "Azure Waves Investments LLC pursues disciplined opportunities across real estate, private companies, public markets, and strategic investments.",
  openGraph: {
    title: "Azure Waves Investments",
    description:
      "Disciplined capital. Diversified perspective. Enduring ambition.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
