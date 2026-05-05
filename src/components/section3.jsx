import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

const projects = [
  { 
    id: "01", 
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200", 
    title: "Obsidian", 
    subtitle: "Sanctuary",
    desc: "A study in monochromatic depth. Raw basalt textures meet the precision of blackened steel." 
  },
  { 
    id: "02", 
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200", 
    title: "Nordic", 
    subtitle: "Solace",
    desc: "Intentional minimalism focusing on the tactile warmth of white oak and diffused morning light." 
  },
  { 
    id: "03", 
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1538872419633402872/original/4a0f1c85-078a-456b-95b3-d2fa85aa6102.jpeg?im_w=1200", 
    title: "Terracotta", 
    subtitle: "Loft",
    desc: "Industrial volumes softened by clay-based palettes and reclaimed organic materials." 
  },
  { 
    id: "04", 
    src: "https://canadianhometrends.com/wp-content/uploads/2018/07/IMGP2648.jpg", 
    title: "Ethereal", 
    subtitle: "Glass",
    desc: "Blurring boundaries between landscape and interior through architectural transparency." 
  },
];

export default function DesignPortfolio() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const internalProgress = useRef(0);

  useEffect(() => {
    const handleWheel = (e) => {
      if (!isHovered) return;
      const isAtStart = internalProgress.current <= 0 && e.deltaY < 0;
      const isAtEnd = internalProgress.current >= 1 && e.deltaY > 0;

      if (!isAtStart && !isAtEnd) {
        if (e.cancelable) e.preventDefault();
        const sensitivity = 0.001; 
        const nextValue = Math.min(Math.max(internalProgress.current + (e.deltaY * sensitivity), 0), 1);
        
        gsap.to(internalProgress, {
          current: nextValue,
          duration: 0.5,
          onUpdate: () => {
            const newIndex = Math.min(Math.floor(internalProgress.current * projects.length), projects.length - 1);
            if (newIndex !== index) setIndex(newIndex);
          }
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isHovered, index]);

  return (
    <section 
      className="relative w-80% h-screen bg-[#0a0a0a] overflow-hidden font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div 
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* BACKGROUND IMAGE (Subtle parallax/scale) */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute right-[10%] w-[55vw] h-[75vh] z-0 overflow-hidden rounded-sm"
          >
            <img 
              src={projects[index].src} 
              alt={projects[index].title} 
              className="w-full h-full object-cover grayscale-[0.3] brightness-75"
            />
          </motion.div>

          {/* TEXT CONTENT (Floating over/beside) */}
          <div className="relative z-10 w-full max-w-7xl px-12 grid grid-cols-12 pointer-events-none">
            <div className="col-span-12 md:col-span-5 flex flex-col justify-center">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-cyan-500 font-mono tracking-[0.4em] text-xs mb-6"
              >
              </motion.span>

              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-7xl md:text-8xl font-extralight text-white leading-[0.8] mb-2 tracking-tighter"
              >
                {projects[index].title} <br />
                <span className="font-serif italic text-white/40 ml-12">{projects[index].subtitle}</span>
              </motion.h2>

              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="h-px w-32 bg-cyan-500 origin-left my-8"
              />

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-gray-400 text-lg font-light leading-relaxed max-w-sm pointer-events-auto"
              >
                {projects[index].desc}
              </motion.p>

              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-10 group flex items-center gap-4 w-fit pointer-events-auto"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white group-hover:text-cyan-400 transition-colors">View Portfolio</span>
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-cyan-500 transition-colors">
                  <span className="text-white text-xs">→</span>
                </div>
              </motion.button>
            </div>
          </div>

          {/* PROGRESS INDICATOR (Vertical) */}
          <div className="absolute left-8 h-[200px] w-px bg-white/10 flex flex-col justify-between py-2">
            {projects.map((_, i) => (
              <div 
                key={i} 
                className={`w-1 h-1 rounded-full transition-all duration-500 mx-auto ${i === index ? 'bg-cyan-500 scale-150' : 'bg-white/20'}`} 
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}