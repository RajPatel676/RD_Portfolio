import Hero from "@/components/sections/Hero";
import HorizontalScrollText from "@/components/sections/HorizontalScrollText";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative w-full">
      <Hero />
      <Work />
      <HorizontalScrollText />
      <About />
      <Contact />
    </main>
  );
}
