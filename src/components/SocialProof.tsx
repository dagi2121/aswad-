import { motion } from 'motion/react';

const clients = [
  "NEXT AI", "PRISM CLOUD", "VELOCITY VENTURES", "ORBITAL", "SYNTH FLOW", 
  "ECHO SAAS", "LUMINA", "VERTEX", "ATLAS DESIGN", "PULSE"
];

const testimonials = [
  {
    name: "Abebe Kassahun",
    role: "Founding Partner",
    company: "Horizon Engineering",
    content: "ASWAD™ didn't just design a logo; they built our entire commercial authority. Their attention to physical detail in packaging is unmatched.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe"
  },
  {
    name: "Meseret Tadesse",
    role: "Director of Product",
    company: "Lumina Labs",
    content: "The level of structured brand guidelines provided by ASWAD™ allowed us to scale our visual presence across three continents seamlessly.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meseret"
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 border-t border-brand-border overflow-hidden">
      {/* Marquee Banner */}
      <div className="relative flex whitespace-nowrap overflow-hidden py-10 border-b border-brand-border bg-white/[0.01]">
        <div className="flex animate-marquee gap-20 items-center">
          {[...clients, ...clients].map((client, idx) => (
            <span key={idx} className="text-4xl md:text-6xl font-black text-white/10 tracking-tighter uppercase whitespace-nowrap">
              {client} •
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-6 mt-32">
        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-10 border border-brand-border/60 bg-white/[0.01] rounded-2xl relative"
            >
              <div className="flex items-center gap-4 mb-8">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-brand-accent bg-brand-bg p-1" />
                <div>
                  <h4 className="font-bold tracking-tight">{t.name}</h4>
                  <p className="text-xs text-brand-muted uppercase tracking-widest font-bold">{t.role} @ {t.company}</p>
                </div>
              </div>
              <p className="text-xl leading-relaxed italic text-white/90">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
