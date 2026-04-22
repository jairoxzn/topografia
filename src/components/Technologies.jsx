import { motion } from 'framer-motion';
import { Plane, Satellite, Navigation, ScanLine } from 'lucide-react';

const technologies = [
  {
    icon: <Plane className="w-12 h-12 text-white" />,
    title: "Drones (UAV)",
    description: "Vehículos aéreos no tripulados para fotogrametría, generando ortofotos y modelos 3D de alta resolución.",
    color: "bg-blue-600"
  },
  {
    icon: <Satellite className="w-12 h-12 text-white" />,
    title: "Imágenes satelitales",
    description: "Análisis multiespectral y procesamiento de imágenes para estudios territoriales a gran escala.",
    color: "bg-indigo-600"
  },
  {
    icon: <Navigation className="w-12 h-12 text-white" />,
    title: "Sistemas GNSS",
    description: "Equipos de posicionamiento global de precisión milimétrica (RTK/PPK) para puntos de control.",
    color: "bg-emerald-600"
  },
  {
    icon: <ScanLine className="w-12 h-12 text-white" />,
    title: "Tecnología LIDAR",
    description: "Escáner láser aerotransportado para levantamientos topográficos penetrando la vegetación densa.",
    color: "bg-purple-600"
  }
];

export default function Technologies() {
  return (
    <section id="tecnologias" className="py-24 bg-brand-dark border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/3">
            <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Innovación</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Tecnología de vanguardia</h3>
            <p className="text-brand-text mb-8 leading-relaxed text-lg">
              Utilizamos equipos de última generación para garantizar la máxima precisión, eficiencia y calidad en todos nuestros proyectos topográficos y geodésicos.
            </p>
            <a href="#contacto" className="inline-flex font-bold text-brand-gold border-b-2 border-brand-gold hover:text-white hover:border-white transition-colors pb-1">
              Descubre cómo trabajamos
            </a>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-brand-card rounded-2xl p-6 hover:shadow-2xl hover:bg-brand-card-hover transition-all border border-brand-card-hover flex flex-col h-full shadow-lg"
              >
                <div className={`${tech.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-md border border-white/10`}>
                  {tech.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{tech.title}</h4>
                <p className="text-brand-muted flex-grow">{tech.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
