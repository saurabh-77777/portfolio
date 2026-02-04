import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import TypingText from "./TypingText";

export default function Hero({ profile }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-in",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08 }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-ping" />
      </div>

      <div className="relative z-10 px-4 text-center">
        <div className="hero-in mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
          Available for freelance & full-time
        </div>

        <h1 className="hero-in mt-7 text-5xl font-extrabold tracking-tight text-white md:text-7xl">
          Hi, I’m{" "}
          <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            {profile?.name || "Saurabh Kumar"}
          </span>
        </h1>

        <p className="hero-in mt-6 h-10 text-2xl font-medium text-white md:text-3xl">
          <TypingText
            words={[
              "MERN Stack Developer",
              "Problem Solver",
              "Building the Future with Code",
              "High-end UI + Motion",
            ]}
            className="text-white"
          />
        </p>

        <p className="hero-in mx-auto mt-6 max-w-2xl text-lg text-white/90">
          Turning ideas into scalable digital experiences. Every line of code is a step toward
          something possible.
        </p>

        <div className="hero-in mt-10 flex flex-wrap justify-center gap-6">
          <a
            href="#projects"
            className="rounded-full bg-white px-8 py-3 font-semibold text-indigo-600 shadow-lg transition-transform hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/60 px-8 py-3 transition hover:bg-white hover:text-indigo-600"
          >
            Let’s Connect
          </a>
        </div>
      </div>
    </section>
  );
}
