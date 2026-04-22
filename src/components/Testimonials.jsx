import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ing. Carlos Mendoza",
    role: "Gerente de Proyectos, Consorcio Vial",
    text: "El servicio de topografía con drones superó nuestras expectativas. La rapidez en la entrega del MDT y las ortofotos nos permitió iniciar el movimiento de tierras una semana antes de lo previsto.",
    rating: 5
  },
  {
    name: "Arq. Valeria Sánchez",
    role: "Supervisora de Obras, Inmobiliaria Sur",
    text: "Excelente precisión en el saneamiento físico-legal. Los planos entregados fueron validados sin problemas en registros públicos. 100% recomendados por su profesionalismo.",
    rating: 5
  },
  {
    name: "Lic. Roberto Alvarado",
    role: "Director de Catastro Municipal",
    text: "La actualización catastral urbana que realizaron para nuestra municipalidad fue impecable. La tecnología LIDAR que utilizaron marcó una diferencia abismal en zonas de difícil acceso.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-brand-dark border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Lo que dicen de nosotros</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Testimonios de Clientes</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-card p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:bg-brand-card-hover transition-all border border-brand-card-hover relative group"
            >
              <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-brand-gold" />
              </div>
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-text mb-8 italic relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-brand-dark flex items-center justify-center text-white font-bold text-lg border border-brand-card-hover shadow-inner">
                  {testimonial.name.charAt(5)} {/* Primera letra después de Ing. / Arq. */}
                </div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-brand-muted">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
