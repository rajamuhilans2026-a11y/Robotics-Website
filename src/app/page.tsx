import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://rcvitc.in/about",
  },
};

export default function HomePage() {
  return <AboutPageView />;
}
