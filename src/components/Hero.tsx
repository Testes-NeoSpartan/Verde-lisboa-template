import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="bento-card col-span-12 lg:col-span-7 row-span-4 bg-verde-light p-10 flex flex-col justify-end relative">
      {/* Background Decor */}
      <div className="absolute top-8 left-10 opacity-5 pointer-events-none">
        <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 90C27.9 90 10 72.1 10 50S27.9 10 50 10s40 17.9 40 40-17.9 40-40 40z"/>
          <path d="M50 20c-16.6 0-30 13.4-30 30s13.4 30 30 30 30-13.4 30-30-13.4-30-30-30z"/>
        </svg>
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-minimal text-verde-forest mb-4 block">Lisboa • Estrela</span>
          <h1 className="heading-serif text-5xl md:text-7xl text-verde-deep mb-6 leading-[0.9]">
            SABORES DA TERRA,<br />
            <span className="italic font-light">ALMA ALFACINHA.</span>
          </h1>
          <p className="text-lg md:text-xl text-verde-forest leading-relaxed max-w-md mb-8">
            Reinventando a tradição portuguesa através de ingredientes 100% orgânicos e vegetais.
          </p>
          
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-verde-deep text-white text-[10px] uppercase tracking-widest rounded-full hover:bg-verde-forest transition-all"
          >
            Descubra o Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
}
