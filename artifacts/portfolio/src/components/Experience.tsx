import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Owner & Founder",
    company: "Kryzen Fashion",
    period: "May 2026 – Present",
    type: "Founder",
    desc: "Founded and leading a premium fashion brand. Responsible for brand identity, business strategy, product development, and digital presence.",
    tags: ["Entrepreneurship", "Brand Strategy", "Leadership"],
    color: "#00E5FF",
  },
  {
    role: "Operations Manager",
    company: "NuvertOS",
    period: "2024 – 2026",
    type: "Full-time",
    desc: "Managed day-to-day operations, streamlined internal workflows, led cross-functional teams, and ensured delivery of key milestones.",
    tags: ["Operations", "Team Leadership", "Process Optimization"],
    color: "#7C3AED",
  },
  {
    role: "Business Development Manager",
    company: "NuvertOS",
    period: "2023 – 2024",
    type: "Full-time",
    desc: "Led business expansion initiatives, managed client acquisition, built strategic partnerships, and drove revenue growth.",
    tags: ["Business Development", "Client Acquisition", "Partnerships"],
    color: "#22C55E",
  },
  {
    role: "Medical Sales Representative",
    company: "Chemosyn Limited",
    period: "2022 – 2023",
    type: "Full-time",
    desc: "Drove healthcare software sales to hospitals and clinics. Built lasting relationships with medical decision-makers and delivered product demos.",
    tags: ["Healthcare", "Sales", "CRM"],
    color: "#F59E0B",
  },
  {
    role: "Telesales Executive",
    company: "Kheloyar Organization",
    period: "2021 – 2022",
    type: "Full-time",
    desc: "Digital product sales through outbound calls. Achieved consistent targets and maintained high customer engagement scores.",
    tags: ["Telesales", "Customer Engagement", "Digital Products"],
    color: "#EF4444",
  },
];

export const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-1/3 w-[500px] h-[500px] rounded-full opacity-[0.03]"
        style={{ background: "radial-gradient(circle, #00E5FF 0%, transparent 70%)", filter: "blur(100px)" }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Career</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00E5FF]/50 via-[#7C3AED]/50 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  className={`relative flex items-start gap-6 lg:gap-0 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  data-testid={`experience-${i}`}
                >
                  {/* Mobile/Desktop dot */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-3 z-10"
                    style={{ background: `linear-gradient(135deg, ${exp.color}, ${exp.color}80)`, boxShadow: `0 0 15px ${exp.color}50` }}>
                    <Briefcase size={14} className="text-black" />
                  </div>

                  {/* Card */}
                  <div className={`flex-1 lg:w-[calc(50%-2rem)] ${isLeft ? "lg:mr-auto lg:pr-12" : "lg:ml-auto lg:pl-12"}`}>
                    <motion.div
                      className="glass-card rounded-2xl p-6"
                      whileHover={{ scale: 1.02, boxShadow: `0 0 25px ${exp.color}20` }}
                      style={{ border: `1px solid ${exp.color}20` }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>{exp.role}</h3>
                          <p style={{ color: exp.color }} className="text-sm font-medium">{exp.company}</p>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[#A0AEC0] flex-shrink-0">
                          <Calendar size={12} />
                          <span>{exp.period}</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#A0AEC0] leading-relaxed mb-4">{exp.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2.5 py-1 rounded-full"
                            style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}25` }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer for opposite side on desktop */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
