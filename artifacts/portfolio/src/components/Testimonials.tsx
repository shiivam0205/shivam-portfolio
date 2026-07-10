import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Rajesh Sharma",
    role: "Director",
    company: "City Healthcare Network",
    text: "Shivam delivered a hospital information system that transformed our patient management. His understanding of both healthcare operations and technology is exceptional.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    role: "Founder",
    company: "EdTech Startup",
    text: "Working with Shivam was a game-changer. He built our entire web platform in record time, and the UI is genuinely beautiful. Our users love it.",
    rating: 5,
  },
  {
    name: "Ankit Gupta",
    role: "CEO",
    company: "SaaS Company",
    text: "Not just a developer — Shivam thinks like a business strategist. He suggested improvements we hadn't thought of and delivered beyond expectations.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "Fashion Brand",
    text: "The website Shivam built for us is stunning. Every detail is polished, the animations are smooth, and our conversion rate increased by 40%.",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
      ))}
    </div>
  );
}

export const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const doubled = [...testimonials, ...testimonials];

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-60 opacity-[0.04]"
        style={{ background: "radial-gradient(ellipse, #7C3AED 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>What Clients Say</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Infinite scroll container */}
        <div className="overflow-hidden relative">
          <div
            className="flex gap-6 w-max"
            style={{
              animation: "marquee 30s linear infinite",
            }}
          >
            {doubled.map((t, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 flex-shrink-0 w-80 relative"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <Quote size={20} className="text-[#00E5FF]/40 mb-4" />
                <p className="text-sm text-[#A0AEC0] leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] flex items-center justify-center text-black text-sm font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-[#A0AEC0]">{t.role}, {t.company}</p>
                    </div>
                  </div>
                  <StarRating count={t.rating} />
                </div>
              </div>
            ))}
          </div>

          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050816] to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050816] to-transparent pointer-events-none z-10" />
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};
