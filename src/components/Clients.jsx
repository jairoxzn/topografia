import { motion } from 'framer-motion';

const clients = [
  { name: "Minera Andina", logo: "M" },
  { name: "Consorcio Vial", logo: "C" },
  { name: "Gobierno Regional", logo: "G" },
  { name: "Inmobiliaria Sur", logo: "I" },
  { name: "Agro Campos", logo: "A" }
];

export default function Clients() {
  return (
    <section className="py-10 bg-brand-dark border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold text-brand-muted uppercase tracking-widest mb-8">
          Empresas que confían en nosotros
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 hover:opacity-100 transition-opacity duration-500">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 text-brand-muted hover:text-brand-text transition-colors cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-card flex items-center justify-center font-black text-xl text-brand-text border border-brand-card-hover shadow-lg">
                {client.logo}
              </div>
              <span className="font-bold text-lg lg:text-xl tracking-wide">{client.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
