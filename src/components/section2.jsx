import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { gsap } from 'gsap';

const projects = [
  { id: 1, src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW50ZXJpb3J8ZW58MHx8MHx8fDA%3D", title: "Living Room", desc: "A creative exploration of digital textures." },
  { id: 2, src: "https://www.centuryply.com/assets/img/blog/30-11-22/imag1.jpg", title: "Kitchen", desc: "Redefining the boundaries of modern UI." },
  { id: 3, src: "https://s3.ap-south-1.amazonaws.com/images.woodenstreet.de/image/data/blog-images/dining-room-decor-ideas/dining-room-decor-ideas.png", title: "Dining Room", desc: "A deep dive into abstract motion design." },
  { id: 4, src: "https://centuryply.com/blogimage/bedroom.png", title: "Bedroom", desc: "The final frontier of visual storytelling." },
];

const Card = ({ project, index, total, progress }) => {
  const start = index / total;
  const end = (index + 1) / total;

  // Logic: First card starts at 1, others at 0.
  const initialOpacity = index === 0 ? 1 : 0;
  
  // Maps our GSAP-driven progress to visibility
  const activeOpacity = useTransform(
    progress, 
    [start - 0.05, start, end - 0.05, end], 
    [initialOpacity, 1, 1, 0]
  );

  // Tear Animations
  const rotateZLeft = useTransform(progress, [start, end], [0, -115]);
  const rotateZRight = useTransform(progress, [start, end], [0, 115]);
  const yPos = useTransform(progress, [start, end], [0, 1000]);
  const xLeft = useTransform(progress, [start, end], ["0%", "-50%"]);
  const xRight = useTransform(progress, [start, end], ["0%", "50%"]);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-between px-[5%] pointer-events-none"
      style={{ zIndex: total - index, opacity: activeOpacity }}
    >
      <div className="relative w-[35vw] aspect-16/10 perspective-2000 shrink-0">
        <motion.div
          style={{ rotateZ: rotateZLeft, x: xLeft, y: yPos, clipPath: 'inset(0 50% 0 0)', backgroundImage: `url(${project.src})`, transformOrigin: "bottom right" }}
          className="absolute inset-0 bg-cover bg-center rounded-l-2xl shadow-2xl border-r border-white/10"
        />
        <motion.div
          style={{ rotateZ: rotateZRight, x: xRight, y: yPos, clipPath: 'inset(0 0 0 50%)', backgroundImage: `url(${project.src})`, transformOrigin: "bottom left" ,opacity: activeOpacity}}
          className="absolute inset-0 bg-cover bg-center rounded-r-2xl shadow-2xl border-l border-white/10"
        />
      </div>

      <div className="w-[30vw] text-white flex flex-col gap-6 pointer-events-auto pl-2" style={{ opacity: activeOpacity }}>
        <h2 className="text-6xl font-black text-cyan-400 uppercase italic leading-none">{project.title}</h2>
        <div className="h-1 w-17 bg-cyan-400" />
        <p className="text-xl text-gray-400 font-medium leading-relaxed">{project.desc}</p>
        </div>
    </motion.div>
  );
};

export default function Section2() {
  const progress = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  
  // We use a ref to track the "internal" numeric value for GSAP
  const internalProgress = useRef(0);

  useEffect(() => {
    const handleWheel = (e) => {
      if (!isHovered) return;

      const isAtStart = internalProgress.current <= 0 && e.deltaY < 0;
      const isAtEnd = internalProgress.current >= 1 && e.deltaY > 0;

      if (!isAtStart && !isAtEnd) {
        if (e.cancelable) e.preventDefault();

        // Calculate next value
        const sensitivity = 0.001; 
        const nextValue = Math.min(Math.max(internalProgress.current + (e.deltaY * sensitivity), 0), 1);
        
        // Use GSAP to animate the change
        gsap.to(internalProgress, {
          current: nextValue,
          duration: 0.5,
          ease: "power2.out", // Smoother exit than standard spring
          onUpdate: () => {
            // Sync GSAP value back to Framer Motion
            progress.set(internalProgress.current);
          }
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isHovered, progress]);

  return (
    <section className="relative bg-[#0e0d0d] flex items-center justify-center overflow-hidden">
      <div 
        className="relative w-[70vw] h-[85vh] flex items-center justify-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {projects.map((project, i) => (
          <Card key={project.id} project={project} index={i} total={projects.length} progress={progress} />
        ))}
      </div>
    </section>
  );
}