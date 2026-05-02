import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import CopyButton from './CopyButton';

export default function Contact() {
  return (
    <section id="contact" className="bento-card col-span-12 lg:col-span-8 row-span-2 bg-verde-accent p-8 md:p-12 text-white flex flex-col md:flex-row justify-between gap-12">
      <div className="flex-1 space-y-10">
        <div>
          <div className="text-minimal opacity-80 mb-4 text-verde-bg">Visite-nos ou Reserve</div>
          <address className="not-italic">
            <h2 className="text-4xl font-serif mb-2">Rua da Estrela, 42</h2>
            <p className="text-sm opacity-90 font-light max-w-xs">Estrela, 1200-667 Lisboa, Portugal. No coração da cidade, entre o jardim e o rio.</p>
          </address>
        </div>

        <div className="space-y-6">
          <CopyButton 
            label="Telefone" 
            value="+351 210 000 000" 
            icon={<Phone className="w-5 h-5" />} 
          />
          <CopyButton 
            label="Email de Reservas" 
            value="geral@verdelisboa.com" 
            icon={<Mail className="w-5 h-5" />} 
          />
          <a 
            href="https://wa.me/351210000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-4 px-6 py-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10 group"
          >
            <div className="w-10 h-10 rounded-full bg-verde-bg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-verde-accent" />
            </div>
            <div>
              <p className="text-[8px] uppercase tracking-widest text-verde-bg opacity-70">WhatsApp</p>
              <p className="text-sm font-bold">Reservar via Mensagem</p>
            </div>
          </a>
        </div>
      </div>

      <div className="flex flex-col justify-between items-end gap-12">
        <div className="flex gap-4">
          <a href="https://instagram.com/verdelisboa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-verde-accent transition-all" aria-label="Instagram">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="https://facebook.com/verdelisboa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:bg-white hover:text-verde-accent transition-all" aria-label="Facebook">
            <Facebook className="w-4 h-4" />
          </a>
        </div>

        <a 
          href="https://maps.google.com/?q=Rua+da+Estrela+42+Lisboa" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-24 h-24 border border-white/30 rounded-full flex items-center justify-center text-[10px] tracking-[0.4em] uppercase hover:bg-white hover:text-verde-accent cursor-pointer transition-all text-center leading-tight p-4"
        >
          Ver no Mapa
        </a>
      </div>
    </section>
  );
}
