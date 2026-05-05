
import { motion } from 'framer-motion';

export default function AboutUs() {
  return (
    <section className="relative w-full min-h-screen bg-[#080808] text-white py-20 px-[10%] flex items-center overflow-hidden">
      
      {/* Background Decor - Minimalist Branding */}
      <div className="absolute top-10 left-10 opacity-[0.03] select-none pointer-events-none">
        <h2 className="text-[20vw] font-black leading-none">OASIS</h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* IMAGE BLOCK (5 columns) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative"
        >
          <div className="relative z-10 aspect-3/4 overflow-hidden rounded-sm shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=800" 
              alt="Designer at work" 
              className="w-full h-full object-cover grayscale transition-all duration-1000 hover:grayscale-0"
            />
          </div>
          {/* Cyan accent frame */}
          <div className="absolute -bottom-6 -right-6 w-full h-full border border-cyan-500/20 -z-10" />
        </motion.div>

        {/* CONTENT BLOCK (7 columns) */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan-500 font-mono tracking-[0.4em] uppercase text-xs">Our Narrative</span>
            <h2 className="text-6xl md:text-7xl font-light tracking-tighter leading-none mt-4">
              Defining the <br />
              <span className="font-serif italic text-white/60">Art of Living.</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 text-gray-400 font-light text-xl leading-relaxed"
          >
            <p>
              Interior design is not about filling a space; it is about finding the 
              soul of a structure. At <span className="text-white">Oasis Solace</span>, we 
              transform environments into experiences through a rigorous study of 
              texture, light, and geometry.
            </p>
            <p>
              Whether it’s a high-rise urban loft or a secluded coastal retreat, our 
              approach remains consistent: we strip away the noise to let the 
              materials speak.
            </p>
          </motion.div>

          {/* Signature / CTA */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-8"
          >
            <button className="bg-white text-black px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-cyan-500 hover:text-white transition-all duration-300">
              Our Philosophy
            </button>
            <div className="hidden md:block h-px w-32 bg-white/20" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}