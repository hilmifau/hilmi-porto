import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import BentoProjects from "@/components/BentoProjects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <TechStack />
      <BentoProjects />
      <Experience />
      <Contact />
    </div>
  );
}
