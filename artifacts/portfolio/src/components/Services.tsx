import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Layers, Palette, HeartPulse, Bot, RefreshCw, Shield, Sparkles } from "lucide-react";

const services = [
  { icon: Globe, title: "Website Development", desc: "Fast, responsive, and SEO-optimized websites built with modern frameworks.", color: "#00E5FF" },
  { icon: Layers, title: "SaaS Development", desc: "Scalable SaaS products with robust architecture, auth, and billing systems.", color: "#7C3AED" },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful, user-centric interfaces designed to maximize engagement and conversions.", color: "#F59E0B" },
  { icon: HeartPulse, title: "Healthcare Software", desc: "HIPAA-aware healthcare applications — HIS, CRM, and patient management systems.", color: "#22C55E" },
  { icon: Bot, title: "AI Integration", desc: "Intelligent automation using OpenAI, LangChain, and custom AI pipelines.", color: "#EF4444" },
  { icon: RefreshCw, title: "Website Redesign", desc: "Breathe new life into outdated websites with modern design and improved performance.", color: "#00E5FF" },
  { icon: Shield, title: "Maintenance & Support", desc: "Ongoing maintenance, monitoring, and priority support to keep your app healthy.", color: "#7C3AED" },
  { icon: Sparkles, title: "Business Automation", desc: "Streamline workflows with custom automation tools that save time and cut costs.", color: "#F59E0B" },
];

const whyChooseMe = [
  { title: "Business Mindset", desc: "Every product decision is backed by business logic, not just code." },
  { title: "Modern UI", desc: "Pixel-perfect designs that impress users and build trust instantly." },
  { title: "Fast Delivery", desc: "Rapid development without compromising quality or attention to detail." },
  { title: "Long-Term Support", desc: "Available for ongoing improvements, updates, and technical guidance." },
  { title: "Scalable Architecture", desc: "Built to grow — from MVP to enterprise without rewrites." },
  { title: "Creative Problem Solving", desc: "Unique solutions tailored to your specific challenges and goals." },
];

export const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">What I Offer</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Services</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                className="glass-card rounded-2xl p-6 group cursor-default relative overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{
                  scale: 1.03,
                  borderColor: `${svc.color}40`,
                  boxShadow: `0 0 30px ${svc.color}20`,
                }}
                data-testid={`service-card-${svc.title}`}
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${svc.color}08, transparent 60%)` }} />

                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${svc.color}15`, border: `1px solid ${svc.color}30` }}>
                  <Icon size={22} style={{ color: svc.color }} />
                </div>
                <h3 className="text-sm font-bold text-white mb-2" style={{ fontFamily: "var(--app-font-display)" }}>{svc.title}</h3>
                <p className="text-xs text-[#A0AEC0] leading-relaxed">{svc.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Why Choose Me */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8" style={{ fontFamily: "var(--app-font-display)" }}>
            Why Choose <span className="text-gradient">Me</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyChooseMe.map((item, i) => (
              <motion.div
                key={item.title}
                className="flex gap-4 glass-card rounded-xl p-5"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0,229,255,0.1)" }}
                data-testid={`why-choose-${i}`}
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                  <p className="text-xs text-[#A0AEC0] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
