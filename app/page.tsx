import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Services from "@/components/Services";
import Articles from "@/components/Articles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-[var(--bg-primary)] overflow-hidden">
      <Hero />
      <Trust />
      <Expertise />
      <Projects />
      <Experience />
      <TechStack />
      <Services />
      <Articles />
      <Contact />
      <Footer />
    </main>
  );
}
