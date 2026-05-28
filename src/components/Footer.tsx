import { motion } from 'motion/react';
import { Mail, Instagram, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="pt-44 pb-12 px-6 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 mb-44">
          <div>
            <h2 className="text-4xl md:text-7xl font-black tracking-[-0.05em] leading-[0.85] uppercase mb-12">
              READY TO ELEVATE YOUR <br />
              <span className="text-brand-muted">COMMERCIAL</span> IDENTITY?
            </h2>
            <div className="space-y-8">
              <a 
                href="mailto:malefya88@gmail.com" 
                className="inline-block text-2xl md:text-3xl font-black uppercase tracking-tighter border-b-2 border-white pb-2 hover:text-zinc-400 hover:border-zinc-400 transition-all"
              >
                malefya88@gmail.com
              </a>
              <div className="flex flex-col gap-4">
                <button 
                  onClick={onOpenBooking}
                  className="text-sm font-black uppercase tracking-[0.3em] text-white hover:text-brand-muted transition-colors text-left flex items-center gap-3 cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                  Schedule a Consultation
                </button>
                <div className="flex flex-col gap-2">
                  <a href="tel:+251934480929" className="text-sm font-bold uppercase tracking-widest hover:text-white transition-colors">
                    +251 934 480 929
                  </a>
                  <a href="https://t.me/aswadcreatives_et" target="_blank" rel="noopener noreferrer" className="text-sm font-bold uppercase tracking-widest hover:text-white transition-colors">
                    Telegram: @aswadcreatives_et
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 pt-4">
            <div className="space-y-8">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">Studio</p>
              <ul className="space-y-3 text-xs font-bold uppercase tracking-widest">
                <li><a href="#services" className="hover:text-white transition-colors">Capabilities</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Archives</a></li>
                <li><a href="https://web.facebook.com/profile.php?id=61589402686068" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Availability</a></li>
              </ul>
            </div>
            <div className="space-y-8">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">Location</p>
              <div className="text-xs font-bold uppercase tracking-widest leading-relaxed">
                Addis Ababa, Ethiopia<br/>
                Bole Sub City, 03<br/>
                Global Execution
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 pt-12 border-t border-brand-border text-[9px] font-black uppercase tracking-[0.4em] text-brand-muted">
          <p>© 2026 ASWAD™ STUDIO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Portfolio Archives</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
