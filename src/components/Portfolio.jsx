import { motion } from 'framer-motion';

const projects = [
  {
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop",
    title: "Levantamiento Topográfico Urbano",
    category: "Ortofotografía"
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    title: "Saneamiento Físico-Legal",
    category: "Planos Perimétricos"
  },
  {
    image: "https://i.ibb.co/x85C5M71/Chat-GPT-Image-21-abr-2026-20-24-58.png",
    title: "Control de Movimiento de Tierras",
    category: "Modelos 3D (MDT)"
  },
  {
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=2070&auto=format&fit=crop",
    title: "Inspección de Infraestructura",
    category: "Tecnología UAV"
  }
];

export default function Portfolio() {
  return (
    <section id="portafolio" className="py-24 bg-brand-blue border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Nuestro Trabajo</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Galería de Proyectos</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-2xl h-80 cursor-pointer border border-brand-card-hover"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent opacity-90 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <span className="inline-block px-3 py-1 bg-brand-gold/20 border border-brand-gold/50 text-brand-gold rounded-full text-xs font-bold mb-3 uppercase tracking-wider backdrop-blur-sm">
                  {project.category}
                </span>
                <h4 className="text-white text-2xl font-bold">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
