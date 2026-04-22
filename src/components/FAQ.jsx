import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "¿Qué precisión tienen los levantamientos con dron?",
    answer: "Utilizando puntos de control terrestre (GCP) apoyados con equipos GNSS RTK/PPK, logramos precisiones centimétricas (1-3 cm en horizontal y 3-5 cm en vertical), cumpliendo con los estándares exigidos para proyectos de ingeniería y catastro."
  },
  {
    question: "¿Cuánto demora el servicio?",
    answer: "El tiempo varía según la extensión del área. Sin embargo, el uso de drones reduce el trabajo de campo hasta en un 80% comparado con la topografía tradicional. Un levantamiento de 100 hectáreas puede volarse en un día, con entrega de resultados procesados en 3 a 5 días hábiles."
  },
  {
    question: "¿Los planos tienen validez legal para registros públicos?",
    answer: "Sí. Todos nuestros planos y expedientes técnicos son elaborados, firmados y visados por ingenieros colegiados y habilitados. Tienen total validez para trámites ante SUNARP, municipalidades, COFOPRI y otras entidades estatales."
  },
  {
    question: "¿En qué formatos entregan la información?",
    answer: "Entregamos la información en los formatos estándar de la industria según tus necesidades: CAD (.dwg, .dxf) para planos, GIS (.shp, .kml) para sistemas de información geográfica, Ortofotos (.tif) de alta resolución y Modelos Digitales de Elevación (DEM/DTM/DSM)."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-brand-dark border-b border-brand-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Resolvemos tus dudas</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Preguntas Frecuentes</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-brand-card hover:border-brand-card-hover rounded-2xl overflow-hidden bg-brand-card transition-colors shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
              >
                <span className={`font-bold text-lg pr-8 transition-colors ${openIndex === index ? 'text-brand-gold' : 'text-white'}`}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-brand-dark border border-brand-card-hover p-2 rounded-full shadow-sm shrink-0"
                >
                  <ChevronDown className={`w-5 h-5 transition-colors ${openIndex === index ? 'text-brand-gold' : 'text-brand-muted'}`} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-brand-text leading-relaxed border-t border-brand-card-hover pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
