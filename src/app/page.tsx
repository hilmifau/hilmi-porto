import Hero from "@/components/Hero";
import About from "@/components/About";
import BentoProjects from "@/components/BentoProjects";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <BentoProjects />
      <TechStack />
      <Experience />
      <Contact />
    </div>
  );
}
