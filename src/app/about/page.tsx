import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Robotics Club at VIT Chennai works, our journey across the years, our departments, achievements, and the faculty coordinator who supervises the students who design, build and program its robots.",
  alternates: {
    canonical: "https://rcvitc.in/about",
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

export default function AboutPage() {
  return <AboutPageView />;
}
