/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Menu from './components/Menu';
import Contact from './components/Contact';
import ImageCard from './components/ImageCard';
import LegalModal from './components/LegalModal';

export default function App() {
  const [activeLegal, setActiveLegal] = useState<'tos' | 'privacy' | null>(null);

  const tosContent = (
    <>
      <p>Bem-vindo ao Verde Lisboa. Ao utilizar o nosso website e serviços, concorda com os seguintes termos:</p>
      <h4 className="font-bold pt-4">1. Reservas</h4>
      <p>As reservas estão sujeitas a disponibilidade. Solicitamos que nos informe sobre quaisquer cancelamentos com pelo menos 24 horas de antecedência.</p>
      <h4 className="font-bold pt-4">2. Propriedade Intelectual</h4>
      <p>Todo o conteúdo deste site (textos, imagens, logótipos) é propriedade do Verde Lisboa ou dos seus parceiros.</p>
      <h4 className="font-bold pt-4">3. Uso do Website</h4>
      <p>Os utilizadores comprometem-se a utilizar o site de forma lícita e a não tentar comprometer a sua segurança.</p>
    </>
  );

  const privacyContent = (
    <>
      <p>A sua privacidade é fundamental para nós. Esta política explica como tratamos os seus dados:</p>
      <h4 className="font-bold pt-4">1. Recolha de Dados</h4>
      <p>Recolhemos apenas os dados necessários para processar as suas reservas (nome, telefone, email).</p>
      <h4 className="font-bold pt-4">2. Uso de Dados</h4>
      <p>Os seus dados nunca serão vendidos a terceiros. São utilizados exclusivamente para a gestão da reserva e feedback sobre a sua experiência.</p>
      <h4 className="font-bold pt-4">3. Cookies</h4>
      <p>Utilizamos cookies essenciais para o funcionamento do site e para monitorizar o desempenho (Vercel Speed Insights).</p>
    </>
  );

  return (
    <main className="min-h-screen bg-verde-bg p-4 md:p-6 lg:p-10 flex flex-col pt-32">
      <Header />
      
      <div id="grid-container" className="grid grid-cols-12 gap-4 flex-1">
        <Hero />
        <Philosophy />
        
        <ImageCard 
          src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=1000" 
          alt="Signature Dish" 
          span="col-span-12 lg:col-span-4 row-span-1"
          className="lg:hidden"
        />

        <ImageCard 
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000" 
          alt="Restaurante Interior" 
          span="col-span-12 lg:col-span-7 row-span-2"
        />
        
        <section id="sourcing" className="bento-card col-span-12 lg:col-span-5 row-span-2 bg-white p-8 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div className="text-minimal text-verde-forest opacity-60">Sourcing Local</div>
            <div className="px-2 py-1 bg-verde-bg text-[8px] rounded uppercase font-bold text-verde-forest">100% Biológico</div>
          </div>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-verde-accent"></span>
              <span className="text-sm font-medium">Ervas frescas do nosso terraço em Lisboa</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-verde-accent"></span>
              <span className="text-sm font-medium">Leguminosas biológicas do Ribatejo</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-verde-accent"></span>
              <span className="text-sm font-medium">Cogumelos frescos de Sintra</span>
            </li>
            <li className="flex items-center gap-3 border-t border-verde-bg pt-4 mt-4 text-center">
              <span className="text-[10px] text-verde-forest/50 uppercase tracking-widest font-light italic w-full">
                Honramos a terra em cada detalhe.
              </span>
            </li>
          </ul>
        </section>

        <Menu />
        <Contact />

        <ImageCard 
          src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=1000" 
          alt="Fresh Ingredients" 
          span="col-span-12 md:col-span-4"
        />
        <ImageCard 
          src="https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&q=80&w=1000" 
          alt="Chef at work" 
          span="col-span-6 md:col-span-4"
        />
        <ImageCard 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000" 
          alt="Healthy Salad" 
          span="col-span-6 md:col-span-4"
        />

        <ImageCard 
          src="https://images.unsplash.com/photo-1543362106-991f21157f72?auto=format&fit=crop&q=80&w=2000" 
          alt="Botanical detail" 
          span="col-span-12 row-span-1 min-h-[200px]"
          className="opacity-80 grayscale hover:grayscale-0 transition-all font-light"
        />
      </div>

      <footer className="mt-12 mb-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.3em] text-verde-forest opacity-50 gap-6">
        <div>© {new Date().getFullYear()} Verde Lisboa — Restaurante 100% Plant Based (PT)</div>
        <div className="flex gap-8 flex-wrap justify-center">
          <button onClick={() => setActiveLegal('privacy')} className="hover:text-verde-accent transition-colors">Privacidade</button>
          <button onClick={() => setActiveLegal('tos')} className="hover:text-verde-accent transition-colors">Termos</button>
          <a href="#" className="hover:text-verde-accent transition-colors">Sustentabilidade</a>
        </div>
      </footer>

      <LegalModal 
        isOpen={activeLegal === 'tos'} 
        onClose={() => setActiveLegal(null)} 
        title="Termos de Uso" 
        content={tosContent} 
      />
      <LegalModal 
        isOpen={activeLegal === 'privacy'} 
        onClose={() => setActiveLegal(null)} 
        title="Política de Privacidade" 
        content={privacyContent} 
      />
    </main>
  );
}

