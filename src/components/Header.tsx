import { motion } from 'motion/react';
import { Menu, X, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Restaurante', href: '#philosophy' },
    { name: 'Menu', href: '#menu' },
    { name: 'Origem', href: '#sourcing' },
    { name: 'Reservas', href: '#contact' },
  ];

  return (
    <header 
      id="main-header"
      className="fixed top-0 left-0 w-full z-50 py-6"
    >
      <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center text-verde-dark bg-verde-bg/50 backdrop-blur-sm rounded-full py-3 border border-verde-border/50">
        <motion.a 
          href="/" 
          id="logo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-verde-forest rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-verde-bg rounded-full"></div>
          </div>
          <span className="text-2xl font-bold tracking-tight text-verde-deep">Verde Lisboa</span>
        </motion.a>

        {/* Desktop Nav */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8 px-6">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              id={`nav-link-${idx}`}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-minimal opacity-50 hover:opacity-100 transition-opacity"
            >
              {link.name}
            </motion.a>
          ))}
        </nav>

        <motion.button
          id="book-btn-desktop"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="hidden md:block px-6 py-2 bg-verde-forest text-white text-[10px] uppercase tracking-widest rounded-full hover:bg-verde-accent transition-colors mr-4"
        >
          Reservar
        </motion.button>

        <div id="google_translate_element" className="hidden lg:block"></div>

        {/* Mobile Toggle */}
        <button 
          id="mobile-nav-toggle"
          className="md:hidden text-verde-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          id="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-bone border-b border-verde-sage/20 py-8 px-6 flex flex-col gap-6 md:hidden shadow-xl"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="heading-serif text-3xl text-verde-dark"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
}
