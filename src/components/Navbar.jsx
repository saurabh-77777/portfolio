import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ profile }) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const p = dh > 0 ? (st / dh) * 100 : 0;
      setProgress(p);
      setScrolled(st > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[60] h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
        style={{ width: `${progress}%` }}
      />

      <header
        className={
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300 " +
          (scrolled
            ? "border-b border-white/10 bg-[#070A12]/70 backdrop-blur"
            : "bg-transparent")
        }
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-purple-500/20">
              <span className="text-sm font-extrabold text-white">SK</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">{profile?.name || "Saurabh Kumar"}</div>
              <div className="text-xs text-white/60">{profile?.role || "MERN Stack Developer"}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm text-white/75 transition hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-gradient-to-r from-indigo-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              className="hidden rounded-xl px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white sm:inline-flex"
              href="https://github.com/saurabh-77777"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              className="hidden rounded-xl px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white sm:inline-flex"
              href="https://www.linkedin.com/in/saurabh-kumar-4b27812a4"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-sm font-medium text-white shadow-[0_1px_0_0_rgba(255,255,255,0.06)] transition hover:bg-white/[0.10]"
              href={`mailto:${profile?.email || "100rabh@gmail.com"}`}
            >
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" /> Let’s talk
              </span>
            </a>
          </div>
        </div>
      </header>

      <div className="h-16" />
    </>
  );
}
