import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
export default function Page() {
  return (
    <main>
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <footer className="py-10 text-center subtle">© {new Date().getFullYear()} Samarth Prajapati</footer>
    </main>
  );
}
