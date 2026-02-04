import { useEffect } from "react";
import LiveBackground from "./components/LiveBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const PROFILE = {
  name: "Saurabh Kumar",
  role: "MERN Stack Developer",
  email: "100rabh@gmail.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

export default function App() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href^='#']");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070A12] text-white">
      <LiveBackground />
      <Navbar profile={PROFILE} />

      <main className="relative">
        <Hero profile={PROFILE} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
