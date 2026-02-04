import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Contact() {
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
        ".contact-item",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08 }
      );
    }, ref);
    return () => ctx.revert();
  }, [visible]);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-[#070A12]/70 py-28 text-center backdrop-blur-sm"
    >
      {/* subtle ambient glow */}
      <div className="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[160px]" />

      <div
        className={
          "relative mx-auto max-w-3xl px-6 transition-all duration-1000 ease-out " +
          (visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12")
        }
      >
        <h2 className="contact-item mb-6 text-4xl font-extrabold text-white md:text-5xl">
          Let’s Build Something Together
        </h2>

        <p className="contact-item mx-auto mb-12 max-w-xl text-lg text-white/75">
          Whether you have an idea, a project, or an opportunity — the best results
          start with a simple conversation.
        </p>

        {/* Contact Form */}
        <form className="contact-item mx-auto max-w-xl space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
          <div>
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
            />
          </div>

          <div>
            <textarea
              rows="4"
              placeholder="Tell me about your project..."
              className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-white py-3 font-semibold text-indigo-600 shadow-lg transition-transform hover:scale-[1.02]"
          >
            Send Message
          </button>
        </form>

        <div className="contact-item mt-12 text-sm text-white/50">
          Or reach me directly at{" "}
          <a
            href="mailto:100rabh@gmail.com"
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            100rabh@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
