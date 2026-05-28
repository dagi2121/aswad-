import { motion } from 'motion/react';
import type { Service } from '../types';

const services: Service[] = [
  {
    number: "01",
    title: "Brand Architecture",
    description: "Logo systems, comprehensive brand boards, and visual asset direction for commercial entities like furniture and tech firms.",
    tags: ["ID Systems", "Brand Boards", "Typography", "Visual Strategy"]
  },
  {
    number: "02",
    title: "Merchandise & Packaging",
    description: "High-fidelity apparel mockups, premium coffee packaging, and industrial physical communication systems.",
    tags: ["Packaging", "Custom Apparel", "Apparel Mockups", "Physical Assets"]
  },
  {
    number: "03",
    title: "Digital & Media Presence",
    description: "Visual identity for podcasts, landing pages, and interactive Webflow development for market presence.",
    tags: ["Podcast Visuals", "Landing Pages", "Webflow Dev", "Media Assets"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-5xl md:text-8xl font-black tracking-[-0.05em] uppercase mb-12">STUDIO<br/><span className="text-brand-muted">CAPABILITIES.</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-brand-border border border-brand-border">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              className="p-12 space-y-10 bg-brand-bg hover:bg-white/5 transition-colors group"
            >
              <span className="text-xs font-black text-brand-muted tracking-[0.4em] uppercase">{service.number} // CORE</span>
              <div className="space-y-4">
                <h3 className="text-2xl font-black uppercase tracking-tight">{service.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed font-medium">{service.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-2 pt-4">
                {service.tags.map(tag => (
                  <span key={tag} className="text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1.5 border border-brand-border text-brand-muted group-hover:border-white/20 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
