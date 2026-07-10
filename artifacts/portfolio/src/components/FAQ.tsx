import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What services do you offer?",
    a: "I offer full stack web development, UI/UX design, SaaS product development, healthcare software solutions, AI integration, business automation, and ongoing maintenance & support.",
  },
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on scope. A landing page typically takes 1–2 weeks, a full web app 4–8 weeks, and an enterprise system 2–4 months. I provide detailed timelines during discovery.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely. I work with clients globally. I'm comfortable with async communication across time zones, video calls, and collaborative project management tools.",
  },
  {
    q: "What is your development process?",
    a: "I follow a structured process: Discovery & Planning → Design → Development → Testing & QA → Launch → Support. Regular check-ins and transparent communication throughout.",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Yes. All projects include a 30-day post-launch support period. I also offer monthly retainer packages for ongoing maintenance, feature additions, and priority support.",
  },
  {
    q: "How can I contact you for a project?",
    a: "Use the contact form on this page, email me directly, or connect on LinkedIn. I typically respond within 24 hours and offer a free 30-minute discovery call.",
  },
];

export const FAQ = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">FAQs</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Frequently Asked</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-xl overflow-hidden"
              style={{ border: openIndex === i ? "1px solid rgba(0,229,255,0.25)" : "1px solid rgba(255,255,255,0.08)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              data-testid={`faq-item-${i}`}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                data-testid={`faq-toggle-${i}`}
              >
                <span className="text-sm font-semibold text-white">{faq.q}</span>
                <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: openIndex === i ? "rgba(0,229,255,0.15)" : "rgba(255,255,255,0.05)" }}>
                  {openIndex === i
                    ? <Minus size={14} className="text-[#00E5FF]" />
                    : <Plus size={14} className="text-[#A0AEC0]" />}
                </div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-5 pb-5 text-sm text-[#A0AEC0] leading-relaxed border-t border-white/08 pt-3">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
