import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import content from "@/data/content.json";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Hero data={content.hero} contact={content.contact} />
      <About data={content.about} education={content.education} />
      <Skills data={content.skills} />
      <Experience data={content.experience} />
      <Projects data={content.projects} />
      <Contact data={content.contact} />
      <Footer contact={content.contact} name={content.hero.name} />
    </main>
  );
}
