import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { MeshBackground } from "@/components/graphics/mesh-background";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vyoraix.com"),
  title: "Vyora | Premium BPO & AI Customer Experience Solutions",
  description:
    "World-class customer experiences through voice, digital, and AI-powered engagement. Inbound, outbound, omnichannel, and automation solutions for enterprise.",
  keywords: [
    "BPO",
    "contact center",
    "customer experience",
    "AI automation",
    "omnichannel support",
    "voice support",
    "chatbot",
    "Vyora",
  ],
  authors: [{ name: "Vyora" }],
  openGraph: {
    title: "Vyora | Premium BPO & AI Customer Experience Solutions",
    description:
      "World-class customer experiences through voice, digital, and AI-powered engagement solutions for enterprise.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vyora - Intelligent Customer Experience",
      },
    ],
    type: "website",
    locale: "en_US",
    siteName: "Vyora",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyora | Premium BPO & AI Customer Experience Solutions",
    description:
      "World-class customer experiences through voice, digital, and AI-powered engagement.",
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="relative min-h-full font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-vyora-blue focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <MeshBackground />
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
