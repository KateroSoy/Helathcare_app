import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Edukasi', href: '#edukasi' },
    { name: 'Alur Penelitian', href: '#alur' },
    { name: 'Keamanan Data', href: '#keamanan' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 pt-4 ${
        scrolled ? 'md:pt-4' : 'md:pt-6'
      }`}
    >
      <div 
        className={`max-w-7xl mx-auto rounded-full transition-all duration-300 border border-border-accent/40 ${
          scrolled 
          ? 'bg-white/80 backdrop-blur-lg shadow-lg py-3 px-6' 
          : 'bg-white/40 backdrop-blur-sm py-4 px-8'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              R
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-primary tracking-tight leading-none">Red Flag Menstruasi</span>
              <span className="text-[10px] text-text-muted font-medium">FK Unpad Research Education</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-black uppercase tracking-[0.15em] text-text-main hover:text-primary transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button className="text-[11px] font-black uppercase tracking-[0.2em] text-text-main hover:text-primary transition-colors">
              Kontak Peneliti
            </button>
            <button className="bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-primary/20 active:scale-95">
              Mulai Edukasi
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-text-main"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-white mt-2 rounded-2xl border border-border-accent/40 shadow-xl"
      >
        <div className="p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-base font-semibold text-text-main"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="h-px bg-border-accent/40 my-2" />
          <button className="text-base font-semibold text-text-main text-left">
            Kontak Peneliti
          </button>
          <button className="bg-primary text-white w-full py-3 rounded-xl font-bold text-base">
            Mulai Edukasi
          </button>
        </div>
      </motion.div>
    </nav>
  );
}
