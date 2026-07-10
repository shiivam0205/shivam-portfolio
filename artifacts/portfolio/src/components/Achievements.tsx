import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const achievements = [
  { emoji: "🏆", title: "State Football Champion", desc: "Won the state-level football championship representing the district team.", color: "#F59E0B" },
  { emoji: "🥇", title: "District Football Champion", desc: "Led the team to victory in district-level championship tournaments.", color: "#00E5FF" },
  { emoji: "🎯", title: "National Football Camp", desc: "Selected for the national football training camp — top talent recognition.", color: "#7C3AED" },
  { emoji: "💻", title: "Healthcare Software Deployed", desc: "Successfully implemented hospital information systems across multiple facilities.", color: "#22C55E" },
  { emoji: "🚀", title: "Founded Kryzen Fashion", desc: "Launched a premium fashion brand from concept to e-commerce reality in 2026.", color: "#EF4444" },
];

const education = [
  { institution: "LTR Institute", degree: "Professional Certification", period: "2023 – 2024", color: "#00E5FF" },
  { institution: "Galgotias University", degree: "B.Tech Computer Science", period: "2019 – 2023", color: "#7C3AED" },
  { institution: "National Inter College", degree: "Intermediate (Class XII)", period: "2018 – 2019", color: "#22C55E" },
  { institution: "St Joseph's School", degree: "High School (Class X)", period: "2016 – 2017", color: "#F59E0B" },
];

export const Achievements = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="achievements" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #F59E0B 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Achievements */}
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Milestones</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-2xl p-6 text-center group"
              style={{ border: `1px solid ${item.color}15` }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.04, boxShadow: `0 0 30px ${item.color}25`, borderColor: `${item.color}40` }}
              data-testid={`achievement-${i}`}
            >
              <motion.div
                className="text-5xl mb-4 inline-block"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {item.emoji}
              </motion.div>
              <h3 className="text-base font-bold text-white mb-2" style={{ fontFamily: "var(--app-font-display)" }}>{item.title}</h3>
              <p className="text-sm text-[#A0AEC0] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Background</p>
          <h2 className="text-4xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00E5FF]/50 to-transparent" />
          <div className="space-y-6">
            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                className="flex items-start gap-6"
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                data-testid={`education-${i}`}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                  style={{ background: `linear-gradient(135deg, ${edu.color}30, ${edu.color}10)`, border: `2px solid ${edu.color}60` }}>
                  <span className="text-xs font-bold" style={{ color: edu.color }}>{edu.period.split(" – ")[0].slice(-2)}</span>
                </div>
                <motion.div
                  className="flex-1 glass-card rounded-xl p-4"
                  whileHover={{ scale: 1.02, boxShadow: `0 0 20px ${edu.color}15` }}
                >
                  <h4 className="text-base font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>{edu.institution}</h4>
                  <p className="text-sm text-[#A0AEC0]">{edu.degree}</p>
                  <p className="text-xs mt-1" style={{ color: edu.color }}>{edu.period}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
