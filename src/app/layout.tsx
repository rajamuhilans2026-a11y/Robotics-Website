import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://rcvitc.in"),
  title: {
    default: "About | Robotics Club, VIT Chennai",
    template: "%s | Robotics Club, VIT Chennai",
  },
  description:
    "How Robotics Club at VIT Chennai works, our journey across the years, our departments, achievements, and the faculty coordinator who supervises the students who design, build and program its robots.",
  applicationName: "Robotics Club, VIT Chennai",
  keywords: [
    "Robotics Club",
    "VIT Chennai",
    "VITC",
    "robotics",
    "student club",
    "TechnoVIT",
    "robo race",
    "robo sumo",
    "line follower",
    "drones",
    "Arduino workshop",
    "Chennai",
  ],
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "About | Robotics Club, VIT Chennai",
    description:
      "How Robotics Club at VIT Chennai works, our journey across the years, our departments, achievements, and faculty coordinator.",
    url: "https://rcvitc.in/about",
    siteName: "Robotics Club, VIT Chennai",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://rcvitc.in/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Robotics Club, VIT Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Robotics Club, VIT Chennai",
    description:
      "How Robotics Club at VIT Chennai works, our journey across the years, our departments, achievements, and faculty coordinator.",
    images: ["https://rcvitc.in/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} dark antialiased`}>
      <body className="min-h-svh bg-rc-bg text-rc-text">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-rc-bg focus:px-4 focus:py-3 focus:text-rc-ink"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
