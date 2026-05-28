import { motion } from 'motion/react';
import { Quote, ShieldCheck, TrendingUp, DollarSign, Users } from 'lucide-react';

const reasons = [
  {
    icon: <ShieldCheck className="text-white" size={20} />,
    title: "Instant Authority",
    desc: "Transform raw concepts into premium, highly credible industry entities."
  },
  {
    icon: <TrendingUp className="text-white" size={20} />,
    title: "Physical Synergy",
    desc: "Seamlessly blending realistic product packaging with digital presence."
  },
  {
    icon: <DollarSign className="text-white" size={20} />,
    title: "Pricing Dominance",
    desc: "Shift from competing on price to dictating value through superior visuals."
  },
  {
    icon: <Users className="text-white" size={20} />,
    title: "Flawless Architecture",
    desc: "Structured, scalable brand systems built to grow with your organization."
  }
];

export default function WhyBranding() {
  return (
    <section id="about" className="py-32 px-6 border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase max-w-4xl mx-auto mb-10 leading-[1.1]">
            "Design is the silent ambassador of your brand's commercial value."
          </h2>
          <div className="w-20 h-[1px] bg-brand-border mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border border border-brand-border">
          {reasons.map((reason, idx) => (
            <div 
              key={idx}
              className="bg-brand-bg p-12 space-y-6"
            >
              <div className="w-10 h-10 border border-brand-border flex items-center justify-center">
                {reason.icon}
              </div>
              <h3 className="text-sm font-black uppercase tracking-[0.2em]">{reason.title}</h3>
              <p className="text-brand-muted text-[13px] leading-relaxed font-medium uppercase tracking-wider">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
