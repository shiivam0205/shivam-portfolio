import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Instagram, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const contactInfo = [
  { icon: Mail, label: "Email", value: "shivamtiwariiofficiall@gmail.com", href: "mailto:shivamtiwariiofficiall@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 XXXXX XXXXX", href: "tel:+91XXXXXXXXXX" },
  { icon: MapPin, label: "Location", value: "India", href: "#" },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/tshiivam0205", color: "#0077B5" },
  { icon: Github, label: "GitHub", href: "https://github.com/shiivam0205", color: "#FFFFFF" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/Velorix.iio", color: "#E4405F" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/918881632054", color: "#25D366" },
  { icon: Mail, label: "Email", href: "mailto:shivamtiwariiofficiall@gmail.com", color: "#00E5FF" },
];

export const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Form data:", data);
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you within 24 hours.",
    });
    reset();
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #00E5FF 0%, transparent 70%)", filter: "blur(80px)" }} />
      <div className="absolute right-0 top-0 w-80 h-80 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Contact Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Let&apos;s Talk</h3>
              <p className="text-sm text-[#A0AEC0] leading-relaxed">
                Have a project in mind? Looking for a developer with business acumen? I&apos;d love to discuss how we can work together.
              </p>
              <div className="space-y-4 pt-2">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} className="flex items-center gap-3 group" data-testid={`contact-info-${label}`}>
                    <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00E5FF]/20 transition-colors">
                      <Icon size={16} className="text-[#00E5FF]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#A0AEC0]">{label}</p>
                      <p className="text-sm text-white group-hover:text-[#00E5FF] transition-colors">{value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social links */}
              <div className="pt-4 border-t border-white/08">
                <p className="text-xs text-[#A0AEC0] mb-3 uppercase tracking-wider">Find me on</p>
                <div className="flex gap-3">
                  {socials.map(({ icon: Icon, label, href, color }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="w-9 h-9 rounded-xl glass-card flex items-center justify-center"
                      style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                      whileHover={{ scale: 1.1, borderColor: color, boxShadow: `0 0 12px ${color}50` }}
                      data-testid={`social-${label}`}
                    >
                      <Icon size={15} style={{ color }} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card rounded-2xl p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-[#A0AEC0] mb-1.5 block">Name *</label>
                  <input
                    {...register("name")}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors"
                    data-testid="contact-name"
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-[#A0AEC0] mb-1.5 block">Email *</label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors"
                    data-testid="contact-email"
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-[#A0AEC0] mb-1.5 block">Phone</label>
                  <input
                    {...register("phone")}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors"
                    data-testid="contact-phone"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#A0AEC0] mb-1.5 block">Company</label>
                  <input
                    {...register("company")}
                    placeholder="Your company"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors"
                    data-testid="contact-company"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[#A0AEC0] mb-1.5 block">Message *</label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors resize-none"
                  data-testid="contact-message"
                />
                {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                whileHover={!isSubmitting ? { scale: 1.02, boxShadow: "0 0 30px rgba(0,229,255,0.35)" } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                data-testid="contact-submit"
              >
                {isSubmitting ? (
                  <span className="animate-spin w-4 h-4 border-2 border-black/30 border-t-black rounded-full" />
                ) : (
                  <><Send size={15} /> Send Message</>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
