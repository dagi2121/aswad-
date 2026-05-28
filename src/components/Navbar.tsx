import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 border-b border-brand-border bg-brand-bg/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-lg font-black tracking-[0.3em] flex items-center gap-3"
        >
          <div className="w-6 h-6 bg-white flex items-center justify-center">
            <span className="text-black text-[10px]">A</span>
          </div>
          <span>ASWAD™</span>
        </motion.div>
        
        <div className="hidden md:flex gap-12 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted">
          <a href="#services" className="hover:text-white transition-colors">Capabilities</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Archive</a>
          <a href="#about" className="hover:text-white transition-colors">ETHOS</a>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">Studio Available</span>
        </motion.div>
      </div>
    </nav>
  );
}
