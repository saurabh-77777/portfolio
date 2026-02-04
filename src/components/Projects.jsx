import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ExternalLink } from "lucide-react";

export default function Projects() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  const projects = [
    {
      title: "Myntra Clone",
      link: "https://myntra-clone-bay-six.vercel.app",
      description: "A modern e-commerce UI inspired by Myntra with responsive design.",
      stack: ["React", "Tailwind", "UI"],
    },
    {
      title: "Doctor Appointment",
      link: "https://doctor-appointment-coral-eta.vercel.app",
      description: "A full-stack appointment booking system focused on usability and flow.",
      stack: ["MERN", "Auth", "REST"],
    },
    {
      title: "Next Big Idea",
      link: null,
      description: "Currently building something impactful. Stay tuned.",
      stack: ["Product", "Motion", "Performance"],
    },
  ];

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
        ".project-card",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", stagger: 0.12 }
      );
    }, ref);
    return () => ctx.revert();
  }, [visible]);

  return (
    <section id="projects" ref={ref} className="py-24 text-center">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-4xl font-extrabold text-white md:text-5xl">Projects</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          Real-world projects where ideas turn into functional, scalable applications.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              style={{ transitionDelay: `${index * 120}ms` }}
              className={
                "project-card group relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-left text-white shadow-lg shadow-purple-500/15 transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl " +
                (visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")
              }
            >
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <div className="rounded-xl bg-white/10 p-2">
                    <ExternalLink className="h-4 w-4" />
                  </div>
                </div>

                <p className="mt-3 text-white/90">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border-b-2 border-white/60 text-sm font-semibold tracking-wide transition group-hover:border-white"
                    >
                      View Project →
                    </a>
                  ) : (
                    <span className="inline-block text-sm font-semibold italic text-white/80">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 animate-pulse text-lg font-medium text-indigo-300">
          Every project is a step forward. Bigger ideas are already in motion.
        </div>
      </div>
    </section>
  );
}
