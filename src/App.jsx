import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Education from "./components/Education";

const App = () => {
  return (
    <div className="overflow-x-hidden text-stone-300 antialiased scroll-smooth">
      {/* Background Layer */}
      <div className="fixed inset-0 -z-10">
        <div className="relative h-full w-full bg-slate-950">
        </div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="container mx-auto px-8">
        {/* Each section has an ID for smooth scrolling */}
        <section id="hero" className="pt-24">
          <Hero />
        </section>

        <section id="technologies">
          <Technologies />
        </section>

        {/* <section id="projects">
          <Projects />
        </section> */}
      <section id="education">
          <Education />
        </section>
        {/* <section id="experience">
          <Experience />
        </section> */}
      

        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  );
};

export default App;
