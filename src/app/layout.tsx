import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QuoteProvider } from "@/components/QuoteProvider";
import { site } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yard Game Rentals Santa Rosa | Sonoma Lawn Games",
    template: "%s | Sonoma Lawn Games",
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: "Yard Game Rentals Santa Rosa | Sonoma Lawn Games",
    description: site.description,
    url: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-linen text-ink">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <QuoteProvider>
          <Header />
          <div id="content" className="flex-1 scroll-mt-24">
            {children}
          </div>
          <Footer />
        </QuoteProvider>
      </body>
    </html>
  );
}
