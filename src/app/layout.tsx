import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090B0E",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.domain),
  title: {
    default: "Maviya Attar Technologies | Software Engineering, Web Development & Automation in Solapur",
    template: "%s | Maviya Attar Technologies",
  },
  description:
    "Maviya Attar Technologies is a software engineering, full-stack web development, workflow automation, and AI systems studio in Solapur, Maharashtra, India.",
  keywords: [
    "Maviya Attar",
    "Maviya Attar Technologies",
    "Attar Tech Solapur",
    "Best Software Company in Solapur",
    "Software Engineer in Solapur",
    "Web Development Company in Solapur",
    "Best Web Developer in Solapur",
    "Full Stack Development Company in Solapur",
    "Automation Company in Solapur",
    "AI Development Company in Solapur",
    "Ethical Hacker in Solapur",
    "Cybersecurity Consulting Solapur",
    "SaaS Development India",
    "n8n Automation Services India",
    "WhatsApp Business API Automation",
    "Custom Software Development Maharashtra",
    "Next.js Web Development Agency",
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
    locale: "en_IN",
    url: COMPANY_INFO.domain,
    siteName: COMPANY_INFO.name,
    title: "Maviya Attar Technologies | Software, Web & Automation Studio in Solapur",
    description:
      "Custom software, Next.js web applications, n8n workflow automations, and AI systems engineered in Solapur, Maharashtra.",
    images: [
      {
        url: "/logo-original.jpg",
        width: 1200,
        height: 630,
        alt: "Maviya Attar Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maviya Attar Technologies | Software & Automation Studio",
    description:
      "Custom software, Next.js web apps, n8n automations, and AI workflows from Solapur, India.",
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
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <JsonLd type="Organization" />
        <JsonLd type="LocalBusiness" />
        <JsonLd type="WebSite" />
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-[#090B0E] text-zinc-100 font-sans antialiased selection:bg-emerald-500 selection:text-zinc-950">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton variant="floating" />
      </body>
    </html>
  );
}
