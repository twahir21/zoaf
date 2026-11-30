import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";
import Nav from "./components/Nav";
import { Footer } from "./sections";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

const sans = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZOAFO — Zan Ocean and Agro Forest Organization",
  description:
    "An environmental management institution protecting Zanzibar's land, oceans, mangroves, and forests through community-based conservation, education, and sustainable development.",
  keywords: [
    "ZOAFO",
    "Zanzibar",
    "conservation",
    "mangrove",
    "ocean",
    "agroforest",
    "environment",
    "Tanzania",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0060b4",
};

// Marks the document as JS-enabled before first paint so intro elements can
// start hidden without a flash. Skipped when the visitor prefers reduced motion.
const motionFlag = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <SmoothScroll>
          <Nav />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
