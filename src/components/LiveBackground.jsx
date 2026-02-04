import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Full-page animated background using:
 * - Canvas particle field (parallax + connect lines)
 * - GSAP drifting gradient orbs
 */
export default function LiveBackground() {
  // “live type” background overlay (subtle, non-intrusive)
  const textCanvasRef = useRef(null);
  const textRafRef = useRef(0);
  const phrasesRef = useRef([
    "React • Tailwind • GSAP",
    "MERN Stack Developer",
    "Building clean, scalable UI",
    "Performance • UX • Motion",
  ]);
  const typeStateRef = useRef({ pi: 0, ci: 0, dir: 1, last: 0 });
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // typing overlay canvas
    const tCanvas = textCanvasRef.current;
    const tCtx = tCanvas?.getContext?.("2d") || null;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let w = 0;
    let h = 0;
    let particles = [];
    let mouse = { x: 0.5, y: 0.5, active: false };

    const PARTICLE_COUNT = 72;
    const MAX_DIST = 130;

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (tCanvas && tCtx) {
        tCanvas.width = Math.floor(w * dpr);
        tCanvas.height = Math.floor(h * dpr);
        tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    function init() {
      particles = Array.from({ length: PARTICLE_COUNT }).map(() => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.25, 0.25),
        vy: rand(-0.25, 0.25),
        r: rand(1.1, 2.2),
      }));
    }

    function drawTyping(now) {
      if (!tCtx) return;
      tCtx.clearRect(0, 0, w, h);

      const st = typeStateRef.current;
      const phrases = phrasesRef.current;
      const phrase = phrases[st.pi % phrases.length] || "";

      // speed tuning
      const typeSpeed = 36; // ms
      const deleteSpeed = 22;
      const pause = 900;

      if (!st.last) st.last = now;
      const dt = now - st.last;

      let step = st.dir === 1 ? typeSpeed : deleteSpeed;

      // pause at end
      if (st.dir === 1 && st.ci >= phrase.length) step = pause;
      // pause at start
      if (st.dir === -1 && st.ci <= 0) step = 320;

      if (dt >= step) {
        st.last = now;
        if (st.dir === 1) {
          if (st.ci < phrase.length) st.ci += 1;
          else st.dir = -1;
        } else {
          if (st.ci > 0) st.ci -= 1;
          else {
            st.dir = 1;
            st.pi = (st.pi + 1) % phrases.length;
          }
        }
      }

      const text = phrase.slice(0, st.ci);

      // big, subtle background text
      tCtx.save();
      tCtx.globalCompositeOperation = "source-over";
      tCtx.textAlign = "left";
      tCtx.textBaseline = "middle";

      const fontSize = Math.max(26, Math.min(54, Math.floor(w / 22)));
      tCtx.font = `600 ${fontSize}px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial`;

      const grad = tCtx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(99,102,241,0.28)");
      grad.addColorStop(0.5, "rgba(168,85,247,0.24)");
      grad.addColorStop(1, "rgba(236,72,153,0.20)");
      tCtx.fillStyle = grad;

      const x = Math.max(24, w * 0.08);
      const y = Math.max(48, h * 0.18);

      // glow
      tCtx.shadowColor = "rgba(168,85,247,0.22)";
      tCtx.shadowBlur = 18;
      tCtx.fillText(text, x, y);

      // cursor
      const cursor = Math.floor(now / 450) % 2 === 0 ? "|" : "";
      tCtx.shadowBlur = 0;
      tCtx.fillStyle = "rgba(226,232,240,0.20)";
      tCtx.fillText(cursor, x + tCtx.measureText(text).width + 6, y);

      // second line (static, subtle)
      tCtx.font = `500 ${Math.max(12, Math.floor(fontSize * 0.36))}px ui-sans-serif, system-ui`;
      tCtx.fillStyle = "rgba(226,232,240,0.18)";
      tCtx.fillText("scroll to explore • crafted with motion", x, y + Math.max(34, fontSize * 0.85));

      tCtx.restore();
    }

    function tick(now = performance.now()) {
      ctx.clearRect(0, 0, w, h);

      // subtle vignette
      const g = ctx.createRadialGradient(w * 0.5, h * 0.35, 0, w * 0.5, h * 0.35, Math.max(w, h));
      g.addColorStop(0, "rgba(255,255,255,0.03)");
      g.addColorStop(1, "rgba(0,0,0,0.00)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // update
      for (const p of particles) {
        const mx = mouse.active ? (mouse.x - 0.5) * 18 : 0;
        const my = mouse.active ? (mouse.y - 0.5) * 18 : 0;
        p.x += p.vx + mx * 0.01;
        p.y += p.vy + my * 0.01;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.20;
            ctx.strokeStyle = `rgba(148,163,184,${alpha})`; // slate-400-ish
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // points
      for (const p of particles) {
        ctx.fillStyle = "rgba(226,232,240,0.60)"; // slate-200
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // typing overlay
      drawTyping(now);

      rafRef.current = requestAnimationFrame(tick);
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const ro = new ResizeObserver(() => {
      resize();
      init();
    });

    resize();
    init();
    tick();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(textRafRef.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(".lb-orb", {
        y: -18,
        x: 12,
        duration: 5.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.6,
      });

      gsap.to(".lb-orb2", {
        y: 16,
        x: -10,
        duration: 6.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.7,
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Canvas particle field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Live typing overlay */}
      <canvas ref={textCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Gradient orbs */}
      <div className="lb-orb absolute -left-28 top-24 h-[360px] w-[360px] rounded-full bg-violet-500/18 blur-3xl" />
      <div className="lb-orb2 absolute -right-36 top-10 h-[420px] w-[420px] rounded-full bg-cyan-400/14 blur-3xl" />
      <div className="lb-orb absolute left-1/2 top-[55%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-fuchsia-500/12 blur-3xl" />

      {/* subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_680px_at_50%_20%,rgba(255,255,255,0.06),transparent_65%)]" />
    </div>
  );
}
