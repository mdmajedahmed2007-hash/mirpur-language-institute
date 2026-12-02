import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700", "900"], display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Mirpur Language Institute (MLI) — Language For Life | Mirpur, Dhaka", template: "%s | Mirpur Language Institute (MLI)" },
  description: "Mirpur Language Institute (MLI) — Language For Life. Learn Chinese (HSK), IELTS, Japanese, Korean, German, French, Italian, Spanish, Russian, Portuguese, Arabic and Spoken English in Mirpur, Dhaka. Small batches of 10, experienced teachers, one-year studentship.",
  openGraph: { title: "Mirpur Language Institute (MLI) — Language For Life", description: "Learn Today, Lead Tomorrow. 11 languages, small batches of 10, experienced teachers. 741, West Shewrapara, Mirpur, Dhaka 1216.", type: "website" },
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
