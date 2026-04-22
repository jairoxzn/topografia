import { motion } from 'framer-motion';
import { Target, Zap, ShieldCheck, Award } from 'lucide-react';

const benefits = [
  {
    icon: <Target className="w-8 h-8 text-brand-gold" />,
    title: "Precisión garantizada",
    description: "Nuestros equipos calibrados y metodologías rigurosas aseguran resultados con precisión milimétrica."
  },
  {
    icon: <Zap className="w-8 h-8 text-brand-gold" />,
    title: "Tecnología avanzada",
    description: "Innovamos constantemente, incorporando drones y GNSS de última generación a nuestros procesos."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />,
    title: "Resultados confiables",
    description: "Entregables técnicos respaldados por profesionales colegiados y habilitados, listos para trámites legales."
  },
  {
    icon: <Award className="w-8 h-8 text-brand-gold" />,
    title: "Experiencia profesional",
    description: "Años de trayectoria en el sector nos permiten afrontar proyectos de cualquier envergadura y complejidad."
  }
];

export default function Benefits() {
  return (
    <section id="nosotros" className="py-24 bg-brand-blue relative overflow-hidden border-b border-brand-card">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#CCD6F6" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Por qué elegirnos</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Nuestros Beneficios</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-card/50 backdrop-blur-md border border-brand-card-hover p-8 rounded-2xl hover:bg-brand-card transition-colors shadow-lg"
            >
              <div className="bg-brand-dark w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-inner border border-brand-card-hover">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{benefit.title}</h4>
              <p className="text-brand-text leading-relaxed text-sm">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
