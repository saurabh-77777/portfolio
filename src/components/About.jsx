import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-item",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 }
      );
    }, ref);
    return () => ctx.revert();
  }, [visible]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-[#070A12]/70 py-28 text-center backdrop-blur-sm"
    >
      {/* ambient background glows */}
      <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-indigo-500/10 blur-[160px]" />
      <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-purple-500/10 blur-[160px]" />
      <div className="absolute bottom-0 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-sky-400/5 blur-[180px]" />

      <div
        className={
          "relative mx-auto max-w-3xl px-6 transition-all duration-1000 ease-out " +
          (visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")
        }
      >
        <h2 className="about-item text-4xl font-extrabold text-white md:text-5xl">
          About Me
        </h2>

        <div className="about-item mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-80" />

        <p className="about-item mt-8 text-lg leading-relaxed text-white/80">
          I’m a passionate{" "}
          <span className="font-semibold text-indigo-300">
            MERN Stack Developer
          </span>{" "}
          who believes that great software can change the way people think, work,
          and grow.
        </p>

        <p className="about-item mt-6 text-lg leading-relaxed text-white/70">
          I focus on building scalable, clean, and meaningful web experiences.
          Every project I work on is an opportunity to learn, improve, and turn
          ambitious ideas into reality.
        </p>

        <div className="about-item mt-12 inline-block rounded-full border border-white/10 bg-white/5 px-8 py-3 font-medium text-indigo-300 backdrop-blur-md">
          Growth • Consistency • Possibility
        </div>
      </div>
    </section>
  );
}
