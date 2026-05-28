import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { X, ExternalLink, ArrowUpRight } from 'lucide-react';
import type { Project } from '../types';

const projects: Project[] = [
  {
    id: "1",
    title: "Solina Coffee",
    category: "Packaging Design",
    description: "Premium botanical identity and packaging system for an artisan coffee roaster.",
    image: "/src/assets/images/solina_coffee_packaging_1779997818953.png",
    completion: "100%"
  },
  {
    id: "2",
    title: "Roba Sofa",
    category: "Brand Identity",
    description: "Bold commercial identity and apparel system for a premium furniture brand.",
    image: "/src/assets/images/roba_sofa_mockup_1779997781970.png",
    completion: "100%"
  },
  {
    id: "3",
    title: "Rose Podcast",
    category: "Visual Identity",
    description: "Atmospheric branding and studio environmental design for a high-traffic tech podcast.",
    image: "/src/assets/images/rose_podcast_branding_1779997802905.png",
    completion: "100%"
  },
  {
    id: "4",
    title: "Meles Fashion",
    category: "Cultural Apparel",
    description: "Modern geometric identity rooted in traditional motifs for an Addis-based fashion house.",
    image: "/src/assets/images/cultural_apparel_mockup_1779997841633.png",
    completion: "100%"
  }
];

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void; key?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      layoutId={`project-${project.id}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="group cursor-pointer relative"
    >
      <div 
        style={{
          transform: "translateZ(50px)",
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[3/4] overflow-hidden border border-brand-border px-8 pt-12 bg-white/[0.02] group-hover:border-white transition-colors duration-500"
      >
        <img 
          src={project.image} 
          alt={project.title}
          style={{
            transform: "translateZ(75px)",
          }}
          className="w-full h-[70%] object-contain transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-6 left-6 text-[9px] font-black uppercase tracking-[0.3em] text-brand-muted">
          {project.id.padStart(2, '0')} — Active
        </div>
        <div className="absolute bottom-6 right-6">
          <div className="w-10 h-10 border border-brand-border flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>
      <div className="mt-8 space-y-2">
        <span className="text-[9px] uppercase tracking-[0.3em] font-black text-brand-muted">{project.category}</span>
        <h3 className="text-xl font-black uppercase tracking-tight">{project.title}</h3>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-32 px-6 border-b border-brand-border" style={{ perspective: "1000px" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <h2 className="text-5xl font-black tracking-tighter uppercase whitespace-nowrap">Archives<span className="text-brand-muted">.</span></h2>
          <div className="w-full h-[1px] bg-brand-border mb-4 mx-8 hidden md:block" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted whitespace-nowrap">Ref 2026.04</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
            />
            
            <motion.div 
              layoutId={`project-${selectedProject.id}`}
              className="relative w-full max-w-4xl bg-brand-bg border border-brand-border rounded-2xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="aspect-square md:aspect-auto">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <span className="text-sm uppercase tracking-widest font-bold text-brand-accent mb-2">{selectedProject.category}</span>
                  <h3 className="text-4xl font-extrabold tracking-tighter mb-6">{selectedProject.title}</h3>
                  <p className="text-brand-muted text-lg leading-relaxed mb-10">
                    {selectedProject.description}
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between py-4 border-y border-brand-border">
                      <span className="text-sm font-bold uppercase tracking-widest text-brand-muted">Timeline</span>
                      <span className="font-semibold">4-6 Weeks</span>
                    </div>
                    <div className="flex items-center justify-between py-4 border-b border-brand-border">
                      <span className="text-sm font-bold uppercase tracking-widest text-brand-muted">Deliverables</span>
                      <span className="font-semibold">Full Brand Suite</span>
                    </div>
                  </div>

                  <button className="mt-12 w-full py-4 bg-brand-accent rounded-xl font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                    View Case Study <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
