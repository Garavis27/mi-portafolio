import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Technologies from "@/components/Technologies";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Technologies />
      <Services />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
