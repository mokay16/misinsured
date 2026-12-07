import type { Metadata } from "next";
import { Roboto_Serif, Jost, Alfa_Slab_One } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";

const serif = Roboto_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
});

const slab = Alfa_Slab_One({
  variable: "--font-slab",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "MisInsured — Your Insurance Claim Shouldn't Be Another Disaster",
    template: "%s — MisInsured",
  },
  description:
    "Insurance attorney and public adjuster Kathleen DeFever helps homeowners, tenants, landlords and fire survivors understand their claim, know their options, and get what they're owed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${slab.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <RevealOnScroll />
      </body>
    </html>
  );
}
