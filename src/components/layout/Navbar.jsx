import { motion } from 'framer-motion';
import { Menu, X, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certificates', href: '#certifications' },
  { name: 'Education', href: '#education' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isScrolled ? 'bg-bg/95 backdrop-blur-md border-b border-neutral-800 shadow-xl py-0' : 'bg-transparent border-b border-transparent py-2 md:py-4'}`}>
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isScrolled ? 'h-16' : 'h-16 md:h-20'}`}>
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home" className={`flex items-center justify-center bg-white rounded-full text-black font-black hover:bg-primary hover:text-white hover:scale-110 hover:shadow-[0_0_20px_rgba(242,65,57,0.6)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative group ${isScrolled ? 'w-10 h-10 text-base' : 'w-12 h-12 text-xl'}`} title="Ayush Kumar">
              <span className="relative z-10 transition-colors duration-300">AK</span>
              {/* Subtle expanding ping effect underneath on hover */}
              <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:animate-ping transition-opacity duration-300" />
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-textMuted hover:text-white font-bold uppercase tracking-widest text-xs transition-colors duration-300 relative group py-2"
              >
                {link.name}
                {/* Expanding Red Underline Line */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          {/* Right Action */}
          <div className="hidden lg:flex items-center">
            <a href="#contact" className="flex items-center justify-center gap-2 bg-transparent text-white border border-neutral-700 font-bold uppercase text-xs tracking-widest px-6 py-2.5 rounded-full hover:border-primary hover:text-primary hover:shadow-[0_0_15px_rgba(242,65,57,0.3)] hover:-translate-y-1 transition-all duration-300">
              <Mail size={16} />
              CONTACT US
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden bg-surface border-b border-neutral-800"
        >
          <div className="px-4 pt-2 pb-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-sm font-bold text-textMuted uppercase hover:text-primary transition-colors tracking-widest"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="flex items-center gap-2 text-white hover:text-primary font-bold uppercase text-sm tracking-widest transition-colors pt-4 border-t border-neutral-800" onClick={() => setIsOpen(false)}>
              <Mail size={16} />
              CONTACT US
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
