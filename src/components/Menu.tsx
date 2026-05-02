import { motion } from 'motion/react';
import { useState } from 'react';

const MENU_DATA = {
  petiscos: [
    { name: 'Ovos com Tomate (v)', desc: 'Tofu biológico mexido, tomate da época, ervas finas e sourdough', price: '8.5' },
    { name: 'Peixinhos da Horta', desc: 'Feijão-verde crocante com polme leve de arroz e maionese de citrinos', price: '7.5' },
    { name: 'Amêijoas à Bulhão Pato (v)', desc: 'Cogumelos Pleurotus, alho, coentros frescos e limão', price: '12' },
  ],
  pratos: [
    { name: 'Bacalhau à Brás do Campo', desc: 'Corações de palmeira, batata palha artesanal, azeitona preta e cebola confitada', price: '18.5' },
    { name: 'Polvo Lagareiro d’Alba', desc: 'Cogumelo King Oyster grelhado, batata a murro, espinafres e azeite de ervas', price: '19' },
    { name: 'Arroz de Mar Profundo', desc: 'Arroz carolino, algas do Algarve, salicórnia e frutos do mar vegetais', price: '17' },
  ],
  sobremesas: [
    { name: 'Pastel de Nata Desconstruído', desc: 'Creme de baunilha Bourbon, massa folhada crocante e canela', price: '6.5' },
    { name: 'Mousse de Alfarroba e Sal', desc: 'Chocolate 70%, alfarroba do Algarve e flor de sal de Aveiro', price: '7' },
  ]
};

export default function Menu() {
  return (
    <section id="menu" className="bento-card col-span-12 lg:col-span-8 row-span-2 bg-white p-8 flex flex-col justify-between">
      <div className="text-minimal text-verde-forest opacity-60 mb-6">Destaques da Carta Sazonal</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-serif font-bold text-verde-deep border-b border-verde-light pb-1 mb-2">Amêijoas de Cogumelo</h3>
          <p className="text-[10px] text-gray-500 uppercase leading-relaxed font-medium">Pleurotus frescos com alho, coentros e muito limão.</p>
        </div>
        <div>
          <h3 className="text-lg font-serif font-bold text-verde-deep border-b border-verde-light pb-1 mb-2">Arroz do Campo</h3>
          <p className="text-[10px] text-gray-500 uppercase leading-relaxed font-medium">Feijão-verde crocante, salicórnia e arroz carolino.</p>
        </div>
        <div>
          <h3 className="text-lg font-serif font-bold text-verde-deep border-b border-verde-light pb-1 mb-2">Pastel de Nata (v)</h3>
          <p className="text-[10px] text-gray-500 uppercase leading-relaxed font-medium">Versão artesanal 100% vegetal com creme de baunilha.</p>
        </div>
      </div>
    </section>
  );
}
