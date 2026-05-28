import { motion } from 'motion/react';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative pt-44 pb-32 px-6 border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        {/* Status Ticker */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-4 px-4 py-2 border border-brand-border bg-white/5 mb-12"
        >
          <span className="text-[9px] uppercase font-black tracking-[0.3em] text-brand-muted">[Project 04 — ID System]</span>
          <div className="w-[1px] h-3 bg-brand-border" />
          <span className="text-[9px] uppercase font-black tracking-[0.3em] text-white">82% Complete</span>
          <div className="w-[1px] h-3 bg-brand-border" />
          <span className="text-[9px] uppercase font-black tracking-[0.3em] text-brand-muted">Delivery Phase</span>
        </motion.div>

        {/* Headline */}
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-8xl font-black tracking-[-0.04em] leading-[0.85] uppercase mb-12"
            >
              Building <br />
              <span className="text-brand-muted">High-Caliber</span> <br />
              Identities.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-brand-muted font-light leading-snug max-w-2xl mb-12"
            >
              A specialized design collective crafting timeless visual systems, hyper-realistic physical mockups, and structured brand guidelines for premium product, commercial, and engineering brands.
            </motion.p>
            
            <div className="flex flex-wrap gap-6">
              <button 
                onClick={onOpenBooking} 
                className="bg-white text-black px-10 py-5 font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Secure a Consultation
              </button>
              <a href="https://t.me/aswadcreatives_et" target="_blank" rel="noopener noreferrer" className="border border-brand-border text-white px-10 py-5 font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-colors cursor-pointer inline-block">
                Review availability
              </a>
            </div>
          </div>
        </div>

        {/* Global Stats */}
        <div className="mt-32 pt-12 border-t border-brand-border flex flex-wrap gap-x-20 gap-y-8 text-[10px] uppercase font-black tracking-[0.3em] text-brand-muted">
          <p>Graphics Design & Photographer</p>
          <p>Available for Freelance</p>
          <p>Addis Ababa — Ethiopia</p>
        </div>
      </div>
    </section>
  );
}
