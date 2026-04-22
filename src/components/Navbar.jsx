import { useState } from 'react';
import { Menu, X, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-brand-blue/95 backdrop-blur-md shadow-lg border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <div className="bg-brand-card p-2 rounded-lg border border-brand-card-hover">
              <Crosshair className="h-6 w-6 text-brand-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-white leading-none">Topografía</span>
              <span className="font-semibold text-sm text-brand-gold leading-none">Con Drones</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-brand-text hover:text-brand-gold font-medium transition-colors">Inicio</a>
            <a href="#servicios" className="text-brand-text hover:text-brand-gold font-medium transition-colors">Servicios</a>
            <a href="#nosotros" className="text-brand-text hover:text-brand-gold font-medium transition-colors">Nosotros</a>
            <a href="#contacto" className="text-brand-text hover:text-brand-gold font-medium transition-colors">Contacto</a>
            <a href="#contacto" className="bg-brand-gold text-brand-blue px-6 py-2.5 rounded-full font-bold hover:bg-yellow-400 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Solicitar cotización
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-text hover:text-brand-gold p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-card border-t border-brand-card-hover"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#inicio" onClick={() => setIsOpen(false)} className="block text-brand-text hover:text-brand-gold font-medium text-lg">Inicio</a>
              <a href="#servicios" onClick={() => setIsOpen(false)} className="block text-brand-text hover:text-brand-gold font-medium text-lg">Servicios</a>
              <a href="#nosotros" onClick={() => setIsOpen(false)} className="block text-brand-text hover:text-brand-gold font-medium text-lg">Nosotros</a>
              <a href="#contacto" onClick={() => setIsOpen(false)} className="block text-brand-text hover:text-brand-gold font-medium text-lg">Contacto</a>
              <a href="#contacto" onClick={() => setIsOpen(false)} className="block w-full text-center bg-brand-gold text-brand-blue px-6 py-3 rounded-lg font-bold mt-4">
                Solicitar cotización
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
