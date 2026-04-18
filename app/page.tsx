import { Hero } from "@/components/Hero";
import { ScrollStory } from "@/components/ScrollStory";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <main id="top" className="bg-[#010101]">
      <Hero />
      <ScrollStory />
      <SiteFooter />
    </main>
  );
}
