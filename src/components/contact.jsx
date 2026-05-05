
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="relative w-full min-h-screen bg-[#080808] text-white py-24 px-[10%] flex items-center overflow-hidden">
      
      {/* Subtle Background Accent */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
        
        {/* LEFT SIDE: INFO */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <span className="text-cyan-500 font-mono tracking-[0.4em] text-xs uppercase mb-6">Connect</span>
          <h2 className="text-6xl md:text-7xl font-light tracking-tighter leading-tight mb-8">
            Let’s shape your <br />
            <span className="font-serif italic text-white/40">next vision.</span>
          </h2>
          
          <div className="space-y-10 mt-10">
            <div>
              <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mb-2">Inquiries</p>
              <a href="mailto:hello@oasissolace.com" className="text-2xl font-light hover:text-cyan-500 transition-colors">
                studio@oasissolace.com
              </a>
            </div>
            
            <div>
              <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mb-2">Studio</p>
              <p className="text-2xl font-light leading-relaxed">
                124 Silicon District, <br />
                DholakPur, DP 90090
              </p>
            </div>

            <div className="flex gap-8 pt-6">
              {['Instagram', 'LinkedIn', 'Pinterest'].map((social) => (
                <a 
                  key={social} 
                  href="https://chargeraccount.org/wp-content/uploads/2023/06/K7Kk3DSxN0r4AVhONa9ruggbas3DWRIrbnHw1dJc-1-900x600.jpg" 
                  className="text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: FORM */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-sm border border-white/10"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" method="post">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Name</label>
              <input 
                type="text" 
                className="bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-cyan-500 transition-colors font-light"
                placeholder="Chota Bheem"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Email</label>
              <input 
                type="email" 
                className="bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-cyan-500 transition-colors font-light"
                placeholder="MightyRaju@example.com"
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Project Type</label>
              <select className="bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-cyan-500 transition-colors font-light appearance-none text-gray-500">
                <option className="bg-[#080808]">Residential Interior</option>
                <option className="bg-[#080808]">Commercial Space</option>
                <option className="bg-[#080808]">Furniture Curation</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-widest text-gray-400">Message</label>
              <textarea 
                rows="4"
                className="bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-cyan-500 transition-colors font-light resize-none"
                placeholder="Briefly describe your project..."
              />
            </div>

            <div className="md:col-span-2 pt-4">
              <button type='submit' className="w-full bg-white text-black py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-cyan-500 hover:text-white transition-all duration-500">
                Send Inquiry
              </button>
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
}