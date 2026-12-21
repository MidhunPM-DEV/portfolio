import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Work } from "@/components/Work";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen w-full bg-[#0A0A0A]">
        <Hero />
        <About />
        <Expertise />
        <Work />
      </main>
      <Contact />
    </>
  );
}
