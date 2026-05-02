import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export default function Philosophy() {
  return (
    <section id="philosophy" className="bento-card col-span-12 lg:col-span-5 row-span-2 bg-verde-deep p-8 text-verde-bg flex flex-col justify-between shadow-lg">
      <div className="text-minimal opacity-70">A Nossa Filosofia</div>
      <div>
        <h2 className="text-3xl font-serif mb-4 italic text-white">A Cozinha Consciente</h2>
        <p className="text-sm opacity-90 leading-relaxed font-light">
          Acreditamos que a tradição não deve custar o planeta. A nossa cozinha é orientada para o desperdício zero, livre de plástico e dedicada à arte da fermentação portuguesa e ao slow cooking natural.
        </p>
      </div>
    </section>
  );
}
