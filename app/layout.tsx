import type { Metadata } from "next";
// @ts-ignore: SCSS side-effect imports are handled by Next.js.
import "./globals.scss";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageLoader } from "@/components/PageLoader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "BRAINT Packaging Solutions | Packaging Machine Manufacturer",
    template: "%s | BRAINT Packaging Solutions",
  },
  description:
    "Manufacturer of P Form Loader, RFC Filling, Sticker Labelling and Shrink Wrap machines for food, pharma, FMCG and personal care.",
  openGraph: { type: "website", siteName: SITE.name },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
  };
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <PageLoader />
      </body>
    </html>
  );
}
