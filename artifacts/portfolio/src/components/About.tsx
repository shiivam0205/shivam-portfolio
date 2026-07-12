import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Mail, Phone, Globe } from "lucide-react";
import { GitHubStats } from "./GitHubStats";

const info = [
  { icon: MapPin, label: "Location", value: "India" },
  { icon: Mail, label: "Email", value: "shivamtiwariiofficiall@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 88816 32054" },
  { icon: Globe, label: "Languages", value: "English, Hindi" },
];

const timeline = [
  { year: "2021", label: "Started Coding", desc: "Began web development journey" },
  { year: "2022", label: "Healthcare Tech", desc: "Entered healthcare software industry" },
  { year: "2026", label: "Founded Kryzen", desc: "Launched premium fashion brand" },
];

const counterStats = [
  { end: 20, suffix: "+", label: "Projects Completed" },
  { end: 15, suffix: "+", label: "Happy Clients" },
  { end: 3, suffix: "+", label: "Years Experience" },
  { end: 500, suffix: "+", label: "Coffees Consumed ☕" },
];

function useCounter(end: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [end, inView, duration]);
  return count;
}

function Counter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useCounter(end, inView);
  return (
    <div ref={ref} className="text-center" data-testid={`about-counter-${label}`}>
      <div className="text-3xl font-bold text-gradient" style={{ fontFamily: "var(--app-font-display)" }}>
        {count}{suffix}
      </div>
      <div className="text-sm text-[#A0AEC0] mt-1">{label}</div>
    </div>
  );
}

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #00E5FF 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Get To Know</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 space-y-6"
          >
            {/* Avatar */}
            <div className="flex items-center gap-5">
              <div
                className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0"
                style={{ boxShadow: "0 0 30px rgba(0,229,255,0.3)", border: "2px solid rgba(0,229,255,0.3)" }}
              >
                <img src="/avatar.png" alt="Shivam Tiwari" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Shivam Tiwari</h3>
                <p className="text-[#00E5FF] text-sm">Full Stack Developer & Entrepreneur</p>
              </div>
            </div>

            {/* Info list */}
            <div className="space-y-3">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-[#00E5FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A0AEC0]">{label}</p>
                    <p className="text-sm text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Story timeline */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <p className="text-sm font-medium text-[#A0AEC0] uppercase tracking-wider">Journey</p>
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.15 }}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] flex items-center justify-center text-black text-xs font-bold flex-shrink-0">
                      {item.year.slice(-2)}
                    </div>
                    {i < timeline.length - 1 && <div className="w-px h-6 bg-white/10 mt-1" />}
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-[#A0AEC0]">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Bio + counters */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>
                Hi, I&apos;m <span className="text-gradient">Shivam Tiwari</span>
              </h3>
              <div className="space-y-4 text-[#A0AEC0] leading-relaxed">
                <p>
                  I&apos;m a Full Stack Web Developer, UI/UX Designer, Operations Manager, and Business Development Professional passionate about building scalable websites, SaaS products, AI-powered applications, and business solutions.
                </p>
                <p>
                  With experience in healthcare technology, CRM implementation, hospital software deployment, and digital product development, I bridge the gap between business strategy and technology.
                </p>
                <p>
                  Alongside my professional career, I&apos;m building <span className="text-[#00E5FF] font-medium">Kryzen</span>, a premium fashion brand, while helping startups and businesses create impactful digital experiences.
                </p>
              </div>
            </div>

            {/* Counters */}
            <div className="grid grid-cols-2 gap-4">
              {counterStats.map((stat) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-xl p-4"
                  whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(0,229,255,0.1)" }}
                >
                  <Counter end={stat.end} suffix={stat.suffix} label={stat.label} />
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-4 pt-2">
              <motion.button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black font-semibold text-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0,229,255,0.35)" }}
                data-testid="about-hire-btn"
              >
                Get In Touch
              </motion.button>
              <motion.button
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="px-6 py-3 rounded-xl border border-white/15 text-white text-sm hover:bg-white/5 transition-colors"
                whileHover={{ scale: 1.05 }}
                data-testid="about-projects-btn"
              >
                My Work
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* GitHub live stats */}
        <GitHubStats />
      </div>
    </section>
  );
};
