import Contact from "./components/Contact/Contact";
import Experience from "./components/Experience/Experience";
import Hero from "./components/Hero/Hero";
import Intro from "./components/Intro/Intro";
import Route from "./components/Route/Route";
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
        <div className="sections">
          <Intro />
          <Route />
          <Experience />
          <Skills />
        </div>
      </main>
      <Contact />
    </div>
  );
}
