import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Tentang", href: "#about" },
    { name: "Universitas", href: "#universities" },
    { name: "Jadwal", href: "#schedule" },
    { name: "Sponsor", href: "#sponsors" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        <a href="#" className="flex items-center gap-2 group">
          <img src="https://uploads.onecompiler.io/43w9rf9r9/446gjpxtm/P%20(19).png" alt="Logo" className="h-10 w-auto group-hover:rotate-12 transition-transform" />
          <span className="font-bold text-xl tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
            BUF<span className="text-brand-600">2026</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-slate-600 hover:text-brand-600 relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-brand-600 after:left-0 after:-bottom-1 after:transition-all hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
          <a href="#register" className="px-5 py-2.5 bg-brand-600 text-white text-sm font-bold rounded-full shadow-lg hover:shadow-brand-500/30 hover:bg-brand-700 transition-all hover:-translate-y-1">
            Daftar Gratis
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-700">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-slate-700 hover:text-brand-600"
            >
              {link.name}
            </a>
          ))}
          <a href="#register" onClick={() => setIsOpen(false)} className="w-full text-center px-5 py-3 bg-brand-600 text-white font-bold rounded-lg">
            Daftar Gratis
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;