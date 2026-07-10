import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "design", label: "Design" },
  { id: "business", label: "Business" },
  { id: "healthcare", label: "Healthcare" },
];

const skills = [
  { name: "React", level: 90, category: "frontend", color: "#61DAFB" },
  { name: "Next.js", level: 85, category: "frontend", color: "#FFFFFF" },
  { name: "HTML/CSS", level: 95, category: "frontend", color: "#E44D26" },
  { name: "JavaScript", level: 88, category: "frontend", color: "#F7DF1E" },
  { name: "Tailwind CSS", level: 92, category: "frontend", color: "#06B6D4" },
  { name: "Flutter", level: 70, category: "frontend", color: "#54C5F8" },
  { name: "Node.js", level: 85, category: "backend", color: "#339933" },
  { name: "Express.js", level: 85, category: "backend", color: "#FFFFFF" },
  { name: "MongoDB", level: 80, category: "backend", color: "#47A248" },
  { name: "Firebase", level: 80, category: "backend", color: "#FFCA28" },
  { name: "REST API", level: 88, category: "backend", color: "#00E5FF" },
  { name: "PostgreSQL", level: 75, category: "backend", color: "#336791" },
  { name: "Figma", level: 90, category: "design", color: "#F24E1E" },
  { name: "Photoshop", level: 75, category: "design", color: "#31A8FF" },
  { name: "UI Design", level: 88, category: "design", color: "#7C3AED" },
  { name: "UX Design", level: 85, category: "design", color: "#00E5FF" },
  { name: "CRM Systems", level: 82, category: "business", color: "#00E5FF" },
  { name: "Operations", level: 85, category: "business", color: "#7C3AED" },
  { name: "Leadership", level: 80, category: "business", color: "#22C55E" },
  { name: "Project Mgmt", level: 85, category: "business", color: "#F59E0B" },
  { name: "Biz Dev", level: 88, category: "business", color: "#EF4444" },
  { name: "Hospital HIS", level: 90, category: "healthcare", color: "#22C55E" },
  { name: "Healthcare Ops", level: 85, category: "healthcare", color: "#00E5FF" },
  { name: "Medical CRM", level: 82, category: "healthcare", color: "#7C3AED" },
  { name: "SW Deployment", level: 88, category: "healthcare", color: "#F59E0B" },
];

function CircularProgress({ level, color, inView }: { level: number; color: string; inView: boolean }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (inView ? level / 100 : 0) * circumference;

  return (
    <div className="relative w-16 h-16 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
        <motion.circle
          cx="32" cy="32" r={radius} fill="none"
          stroke={color} strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          initial={{ strokeDashoffset: circumference }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          style={{ filter: `drop-shadow(0 0 4px ${color}60)` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-white">{level}%</span>
      </div>
    </div>
  );
}

export const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative">
      <div className="absolute right-0 top-1/3 w-96 h-96 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Expertise</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Skills & Technologies</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat.id
                  ? "bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black"
                  : "glass-card text-[#A0AEC0] hover:text-white border border-white/10"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid={`skill-filter-${cat.id}`}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          layout
        >
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="glass-card rounded-xl p-4 flex items-center gap-4 group cursor-default"
              whileHover={{
                scale: 1.03,
                boxShadow: `0 0 20px ${skill.color}25`,
                borderColor: `${skill.color}40`,
              }}
              style={{ border: "1px solid rgba(255,255,255,0.08)", transition: "border-color 0.3s" }}
              data-testid={`skill-card-${skill.name}`}
            >
              <CircularProgress level={skill.level} color={skill.color} inView={inView} />
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-[#00E5FF] transition-colors">{skill.name}</p>
                <div className="mt-1 h-1 w-20 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(to right, ${skill.color}, ${skill.color}80)` }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.04, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
