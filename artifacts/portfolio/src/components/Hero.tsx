import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Eye, Code2, Braces, Hash, Zap, Triangle, Download } from "lucide-react";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { useGetAnalyticsStats } from "@workspace/api-client-react";

const stats = [
  { value: "20+", label: "Projects" },
  { value: "3+", label: "Years Exp" },
  { value: "Healthcare", label: "Tech Expert" },
  { value: "Business", label: "Solutions" },
];

const floatingIcons = [
  { Icon: Code2, x: "10%", y: "20%", delay: 0, size: 24 },
  { Icon: Braces, x: "80%", y: "15%", delay: 0.5, size: 20 },
  { Icon: Hash, x: "70%", y: "70%", delay: 1, size: 18 },
  { Icon: Zap, x: "15%", y: "75%", delay: 1.5, size: 22 },
  { Icon: Triangle, x: "60%", y: "30%", delay: 0.8, size: 16 },
];

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [prevViews, setPrevViews] = useState<number | null>(null);
  const [flash, setFlash] = useState(false);

  const { data: analyticsData } = useGetAnalyticsStats({
    query: { refetchInterval: 30000 } as Parameters<typeof useGetAnalyticsStats>[0] extends { query?: infer Q } ? Q : never,
  });

  const totalViews = analyticsData?.totalViews ?? null;

  useEffect(() => {
    if (totalViews === null) return;
    if (prevViews !== null && totalViews > prevViews) {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 800);
      return () => clearTimeout(t);
    }
    setPrevViews(totalViews);
    return undefined;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalViews]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    const el = heroRef.current;
    el?.addEventListener("mousemove", handleMouse);
    return () => el?.removeEventListener("mousemove", handleMouse);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Aurora background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #00E5FF 0%, transparent 70%)", filter: "blur(80px)" }}
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)", filter: "blur(80px)" }}
          animate={{ scale: [1, 1.2, 1], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #00E5FF 0%, #7C3AED 50%, transparent 70%)", filter: "blur(60px)" }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Mouse glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0,229,255,0.04), transparent 60%)`,
          transition: "background 0.1s ease",
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1], scale: [1, 1.5, 1] }}
            transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, delay: Math.random() * 5 }}
          />
        ))}
      </div>

      {/* Floating icons */}
      {floatingIcons.map(({ Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute text-[#00E5FF]/20 pointer-events-none hidden md:block"
          style={{ left: x, top: y }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay }}
        >
          <Icon size={size} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">
          {/* Left */}
          <div className="space-y-8">
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <AvailabilityBadge />
            </motion.div>

            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p className="text-[#A0AEC0] text-lg mb-2">Hello, I&apos;m</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-gradient" style={{ fontFamily: "var(--app-font-display)" }}>
                  Shivam Tiwari
                </span>
              </h1>
            </motion.div>

            {/* Typing animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl text-[#00E5FF] font-medium h-8"
            >
              <TypeAnimation
                sequence={[
                  "Full Stack Web Developer",
                  2000,
                  "UI/UX Designer",
                  2000,
                  "Operations Manager",
                  2000,
                  "Business Dev Professional",
                  2000,
                  "Entrepreneur",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-[#A0AEC0] text-lg max-w-lg leading-relaxed"
            >
              I Build Digital Experiences That Grow Businesses.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => scrollTo("#contact")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black font-semibold text-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,229,255,0.4)" }}
                whileTap={{ scale: 0.98 }}
                data-testid="hero-hire-btn"
              >
                Hire Me <ArrowRight size={16} />
              </motion.button>
              <motion.button
                onClick={() => scrollTo("#projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#00E5FF]/50 text-[#00E5FF] font-semibold text-sm hover:bg-[#00E5FF]/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                data-testid="hero-projects-btn"
              >
                View Projects <Eye size={16} />
              </motion.button>
              <motion.a
                href="/cv.pdf"
                download="Shivam_Tiwari_CV.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#7C3AED]/60 text-[#7C3AED] font-semibold text-sm hover:bg-[#7C3AED]/10 transition-colors"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(124,58,237,0.25)" }}
                whileTap={{ scale: 0.98 }}
                data-testid="hero-cv-btn"
              >
                Download CV <Download size={16} />
              </motion.a>
            </motion.div>

            {/* Live visitor count badge */}
            <AnimatePresence>
              {totalViews !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="flex items-center gap-2 w-fit"
                >
                  <motion.div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                    animate={{
                      boxShadow: flash
                        ? ["0 0 0px rgba(0,229,255,0)", "0 0 16px rgba(0,229,255,0.6)", "0 0 0px rgba(0,229,255,0)"]
                        : "0 0 8px rgba(0,229,255,0.15)",
                    }}
                    style={{
                      background: "rgba(0,229,255,0.06)",
                      border: "1px solid rgba(0,229,255,0.2)",
                    }}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E5FF]" />
                    </span>
                    <span className="text-[#00E5FF]">
                      {totalViews.toLocaleString()} portfolio views
                    </span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-xl p-3 text-center"
                  whileHover={{ scale: 1.05, borderColor: "rgba(0,229,255,0.3)" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.1 }}
                  data-testid={`hero-stat-${i}`}
                >
                  <div className="text-lg font-bold text-[#00E5FF]" style={{ fontFamily: "var(--app-font-display)" }}>{stat.value}</div>
                  <div className="text-xs text-[#A0AEC0]">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — Developer Illustration */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Glow blob */}
            <motion.div
              className="absolute w-80 h-80 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, rgba(124,58,237,0.1) 50%, transparent 70%)", filter: "blur(40px)" }}
              animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Card */}
            <motion.div
              className="relative w-80 h-80 rounded-3xl glass-card flex flex-col items-center justify-center gap-4 p-8"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ border: "1px solid rgba(0,229,255,0.2)", boxShadow: "0 0 60px rgba(0,229,255,0.08), 0 0 120px rgba(124,58,237,0.05)" }}
            >
              {/* Avatar */}
              <div className="w-24 h-24 rounded-2xl overflow-hidden" style={{ boxShadow: "0 0 20px rgba(0,229,255,0.3)", border: "2px solid rgba(0,229,255,0.3)" }}>
                <img src="/avatar.png" alt="Shivam Tiwari" className="w-full h-full object-cover" />
              </div>

              {/* Code snippet decoration */}
              <div className="w-full space-y-2">
                <div className="flex gap-2 items-center">
                  <span className="text-[#7C3AED] text-xs font-mono">const</span>
                  <span className="text-[#00E5FF] text-xs font-mono">dev</span>
                  <span className="text-white/60 text-xs font-mono">=</span>
                  <span className="text-[#22C55E] text-xs font-mono">{"{}"}</span>
                </div>
                <div className="flex gap-1 items-center pl-3">
                  <span className="text-white/40 text-xs font-mono">skills:</span>
                  <span className="text-[#00E5FF]/80 text-xs font-mono">[React, Node...]</span>
                </div>
                <div className="flex gap-1 items-center pl-3">
                  <span className="text-white/40 text-xs font-mono">passion:</span>
                  <span className="text-[#22C55E]/80 text-xs font-mono">"Building"</span>
                </div>
                <div className="h-4 flex items-center gap-1">
                  <span className="text-[#00E5FF] text-sm font-mono">|</span>
                </div>
              </div>

              {/* Orbit ring */}
              <motion.div
                className="absolute inset-[-20px] rounded-full border border-[#00E5FF]/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-2 right-8 w-3 h-3 rounded-full bg-[#00E5FF]/60" />
              </motion.div>
              <motion.div
                className="absolute inset-[-40px] rounded-full border border-[#7C3AED]/08"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute bottom-4 left-6 w-2 h-2 rounded-full bg-[#7C3AED]/60" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-[#A0AEC0]">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-[#00E5FF] to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: "top" }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};
