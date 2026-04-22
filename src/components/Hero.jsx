import { motion } from 'framer-motion';
import { ArrowRight, Map } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 to-brand-blue/80 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1579820010410-c10411aaaa88?q=80&w=2097&auto=format&fit=crop" 
          alt="Dron sobrevolando terreno" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/20 text-brand-gold font-medium mb-6 border border-brand-gold/30">
              <Map className="w-4 h-4" />
              <span>Precisión y tecnología</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Servicios de <span className="text-brand-gold">Topografía con Drone</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto lg:mx-0">
              Trabajos en topografía y geodesia para catastro rural, urbano y minero. Resultados precisos, rápidos y confiables con tecnología de vanguardia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contacto" className="bg-brand-gold text-brand-blue font-bold px-8 py-4 rounded-full hover:bg-yellow-400 transition-all flex items-center justify-center gap-2 shadow-lg transform hover:-translate-y-1">
                Contáctanos <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#servicios" className="bg-white/10 text-white border border-white/30 font-bold px-8 py-4 rounded-full hover:bg-white/20 transition-all flex items-center justify-center backdrop-blur-sm">
                Nuestros servicios
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="absolute inset-0 bg-brand-gold rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=2070&auto=format&fit=crop" 
              alt="Drone profesional" 
              className="relative z-10 w-full h-auto rounded-2xl shadow-2xl border-4 border-white/10"
            />
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl z-20 flex items-center gap-4">
              <div className="bg-brand-green/10 p-3 rounded-full">
                <Map className="w-8 h-8 text-brand-green" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Precisión CM</p>
                <p className="text-xl font-bold text-brand-blue">Alta Exactitud</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave bottom shape */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto text-brand-light fill-current">
          <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
}
