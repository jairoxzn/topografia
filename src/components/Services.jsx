import { motion } from 'framer-motion';
import { FileText, MapPin, Ruler, Compass, Layers, CheckSquare } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-10 h-10 text-brand-gold" />,
    title: "Gestión territorial y saneamiento físico-legal",
    description: "Servicios completos para la regularización de la propiedad y delimitación territorial precisa."
  },
  {
    icon: <FileText className="w-10 h-10 text-brand-gold" />,
    title: "Elaboración de planos técnicos",
    description: "Diseño y dibujo de planos topográficos de alta precisión para diversos proyectos de ingeniería."
  },
  {
    icon: <MapPin className="w-10 h-10 text-brand-gold" />,
    title: "Planos perimétricos comunales",
    description: "Levantamientos para comunidades y zonas rurales asegurando límites exactos y reconocidos."
  },
  {
    icon: <Ruler className="w-10 h-10 text-brand-gold" />,
    title: "Verificación de límites",
    description: "Comprobación en campo de linderos mediante equipos de precisión milimétrica."
  },
  {
    icon: <CheckSquare className="w-10 h-10 text-brand-gold" />,
    title: "Diagnóstico catastral",
    description: "Análisis y evaluación de la situación real de predios urbanos y rústicos frente a registros públicos."
  },
  {
    icon: <Compass className="w-10 h-10 text-brand-gold" />,
    title: "Georreferenciación UTM",
    description: "Establecimiento de puntos de control geodésico y enlace al Sistema Geodésico Nacional."
  }
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-brand-blue border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Lo que hacemos</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Principales servicios</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-brand-card p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-brand-card-hover transition-all border border-brand-card-hover group"
            >
              <div className="bg-brand-dark w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-blue border border-brand-card-hover transition-colors shadow-inner">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-brand-gold transition-colors">{service.title}</h4>
              <p className="text-brand-text leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
