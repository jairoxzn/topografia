import { motion } from 'framer-motion';

export default function VideoPromo() {
  return (
    <section className="py-24 bg-brand-dark border-b border-brand-card relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-blue via-brand-dark to-brand-dark"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Innovación Visual</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">¿Cómo revolucionan los drones la topografía?</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
          <p className="mt-6 text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Descubre cómo la integración de vehículos aéreos no tripulados (UAV) y tecnología GPS/RTK permite obtener mapeos de precisión centimétrica en tiempo récord y con máxima seguridad.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(10,25,47,0.8)] border border-brand-card-hover max-w-4xl mx-auto bg-black"
        >
          {/* Contenedor responsivo para el video 16:9 */}
          <div className="relative pt-[56.25%]">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/yBO3fGbnXwk?rel=0"
              title="Topografía con Drones"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen>
            </iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
