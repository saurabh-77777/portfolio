import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Express",
    "Tailwind",
    "GSAP",
    "REST APIs",
    "JWT",
    "Git/GitHub",
    "Vite",
    "Performance",
    "Accessibility",
  ];

  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-pill",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.03 }
      );
    }, ref);
    return () => ctx.revert();
  }, [visible]);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative overflow-hidden bg-[#070A12]/70 py-28 text-center backdrop-blur-sm"
    >
      {/* ambient glows */}
      <div className="absolute -left-40 top-10 h-[32rem] w-[32rem] rounded-full bg-indigo-500/10 blur-[160px]" />
      <div className="absolute -right-40 top-24 h-[32rem] w-[32rem] rounded-full bg-purple-500/10 blur-[160px]" />

      <div
        className={
          "relative mx-auto max-w-5xl px-6 transition-all duration-1000 ease-out " +
          (visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")
        }
      >
        <h2 className="text-4xl font-extrabold text-white md:text-5xl">
          Skills & Tools
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">
          Technologies I use to turn ideas into reliable, scalable, and modern web
          applications.
        </p>

        {/* subtle divider */}
        <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <span
              key={skill}
              style={{ transitionDelay: `${index * 40}ms` }}
              className={
                "skill-pill group relative rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold tracking-wide text-white/90 backdrop-blur-md transition-all duration-300 " +
                "hover:scale-110 hover:text-white hover:shadow-xl hover:shadow-indigo-500/20 " +
                (visible ? "opacity-100" : "opacity-0")
              }
            >
              {/* hover glow ring */}
              <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 ring-2 ring-indigo-400/40 transition group-hover:opacity-100" />
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-16 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3 font-medium text-indigo-300 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
          Learning never stops. Skills evolve. Possibilities expand.
        </div>
      </div>
    </section>
  );
}
