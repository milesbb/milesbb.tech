import About from "./components/About/About";
import Bio from "./components/Bio/Bio";
import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import FeaturedProject from "./components/FeaturedProject/FeaturedProject";
import Hero from "./components/Hero/Hero";
import ScrollDownHint from "./components/ScrollDownHint/ScrollDownHint";
import Skills from "./components/Skills/Skills";
import TopLinks from "./components/TopLinks/TopLinks";

export default function App() {
  return (
    <div className="app">
      <ScrollDownHint />
      <TopLinks />
      <main>
        <Hero />
        <Bio />
        <FeaturedProject />
        <About />
        <Skills />
        <Experience />
      </main>
      <Contact />
    </div>
  );
}
