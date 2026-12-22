import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { BUSINESS_NAME, SITE_URL, withBasePath } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Firsthand Lawn and Landscape, LLC | 5-Star Lawn Care in Orlando, FL",
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    "5.0-star rated lawn care and landscaping in Orlando, FL (32804). Request a free quote from Firsthand Lawn and Landscape, LLC at (407) 584-3784.",
  icons: {
    icon: withBasePath("/favicon.svg"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E5631",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white pb-24 text-charcoal md:pb-0">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
