import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/ui/Preloader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07090E",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.domain),
  title: {
    default: "Maviya Attar Technologies | Best Software, Web Development & Automation Company in Solapur",
    template: "%s | Maviya Attar Technologies",
  },
  description:
    "Maviya Attar Technologies builds high-performance Next.js websites, custom business software, n8n workflow automations, SaaS products, and AI solutions in Solapur, Maharashtra.",
  keywords: [
    "Maviya Attar",
    "Maviya Attar Technologies",
    "Attar Technologies Solapur",
    "Best Software Company in Solapur",
    "software company in Solapur",
    "software development company in Solapur",
    "web development company in Solapur",
    "Best Web Developer in Solapur",
    "website development company in Solapur",
    "full stack development company in Solapur",
    "automation company in Solapur",
    "AI development company in Solapur",
    "Ethical Hacker in Solapur",
    "SaaS development company",
    "n8n automation services",
    "WhatsApp automation services",
    "business automation services",
    "custom software development",
    "Next.js web development",
  ],
  authors: [{ name: COMPANY_INFO.founder, url: COMPANY_INFO.domain }],
  creator: COMPANY_INFO.founder,
  publisher: COMPANY_INFO.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: COMPANY_INFO.domain,
    siteName: COMPANY_INFO.name,
    title: "Maviya Attar Technologies | Custom Software, Automation & AI Solutions in Solapur",
    description:
      "Engineered software, modern websites, n8n workflows, and AI solutions built to scale modern businesses. Based in Solapur, Maharashtra with global delivery.",
    images: [
      {
        url: "/logo-original.jpg",
        width: 1200,
        height: 630,
        alt: "Maviya Attar Technologies Brand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maviya Attar Technologies | Software • Automation • AI",
    description:
      "Custom software, high-converting websites, n8n business automation, and AI workflows.",
    images: ["/logo-original.jpg"],
    creator: "@maviyaattar",
  },
  alternates: {
    canonical: COMPANY_INFO.domain,
    types: {
      "text/plain": `${COMPANY_INFO.domain}/llms.txt`,
    },
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Solapur, Maharashtra, India",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <head>
        <JsonLd type="Organization" />
        <JsonLd type="LocalBusiness" />
        <JsonLd type="WebSite" />
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-[#07090E] text-slate-100 antialiased selection:bg-blue-600 selection:text-white">
        <Preloader />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton variant="floating" />
      </body>
    </html>
  );
}
