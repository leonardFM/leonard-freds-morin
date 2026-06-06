import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Articles from "@/components/Articles";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-900 overflow-hidden">
      <Hero />
      <Trust />
      <Expertise />
      <Projects />
      <Experience />
      <Articles />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
