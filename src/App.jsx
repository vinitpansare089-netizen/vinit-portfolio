import Navbar from "./components/Navbar";
import { Analytics } from "@vercel/analytics/react";

import Hero from "./components/Hero";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import Architecture from "./components/Architecture";
import Skills from "./components/Skills";
import About from "./components/About";
import Learning from "./components/Learning";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Achievements />
      <Projects />
      <Architecture />
      <Skills />
      <About />
      <Learning />
      <Contact />
      <Footer />

      <Analytics />
    </>
  );
}

export default App;
