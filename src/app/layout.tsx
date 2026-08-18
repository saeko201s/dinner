import type { Metadata } from "next";
import { Cairo, Readex_Pro } from "next/font/google";
import "./globals.css";

const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["latin", "arabic"],
  weight: ["300", "400", "500", "600", "700"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "LUMIÈRE | مطعم ولاونج لوميير - تجربة طعام استثنائية 2026",
  description: "استمتع بقائمة طعام فاخرة تجمع بين فنون الطهي العصرية وأجود المكونات العالمية في أجواء ساحرة.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${readex.variable} ${cairo.variable} dark`}>
      <body className="min-h-screen bg-[#07090e] text-[#f3f4f6] font-sans antialiased selection:bg-amber-500/30 selection:text-amber-300">
        {children}
      </body>
    </html>
  );
}

