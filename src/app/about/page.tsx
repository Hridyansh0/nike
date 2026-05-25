import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us | Nike Store",
  description: "Learn about our store and Nike's legacy of innovation.",
};

export default function AboutPage() {
  return <AboutContent />;
}
