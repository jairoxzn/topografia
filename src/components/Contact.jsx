import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value || 'Sin Asunto';
    const message = document.getElementById('message').value;

    const text = `Hola, mi nombre es *${name}*.%0A%0A*Email:* ${email}%0A*Asunto:* ${subject}%0A%0A*Mensaje:* ${message}`;
    window.open(`https://wa.me/51949877300?text=${text}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 bg-brand-blue border-b border-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">Hablemos</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white">Solicita una cotización</h3>
          <div className="mt-4 w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 bg-brand-card rounded-3xl shadow-2xl overflow-hidden border border-brand-card-hover">
          
          {/* Contact Info */}
          <div className="lg:col-span-2 bg-brand-dark text-white p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue opacity-20 rounded-full -mr-32 -mt-32 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-gold opacity-10 rounded-full -ml-20 -mb-20 blur-xl"></div>
            
            <div className="relative z-10">
              <h4 className="text-2xl font-bold mb-2 text-white">Información de contacto</h4>
              <p className="text-brand-muted mb-10">Estamos listos para ayudarte con tu próximo proyecto topográfico.</p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-card rounded-full flex items-center justify-center shrink-0 border border-brand-card-hover">
                    <Phone className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-brand-muted">WhatsApp / Teléfono</p>
                    <a href="https://wa.me/51949877300" target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-white hover:text-brand-gold transition-colors">
                      949 877 300
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-card rounded-full flex items-center justify-center shrink-0 border border-brand-card-hover">
                    <Mail className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-brand-muted">Correo Electrónico</p>
                    <a href="mailto:consultasgen18@gmail.com" className="text-lg font-bold text-white hover:text-brand-gold transition-colors">
                      consultasgen18@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-card rounded-full flex items-center justify-center shrink-0 border border-brand-card-hover">
                    <MapPin className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-brand-muted">Ubicación</p>
                    <p className="text-lg font-bold text-white">Atención a nivel nacional</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-10">
            <h4 className="text-2xl font-bold text-white mb-6">Envíanos un mensaje</h4>
            <form className="space-y-6" onSubmit={handleWhatsAppSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-brand-text mb-2">Nombre completo</label>
                  <input type="text" id="name" required className="w-full px-4 py-3 bg-brand-dark rounded-lg border border-brand-card-hover text-white focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all placeholder-gray-600" placeholder="Ej. Juan Pérez" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-brand-text mb-2">Correo electrónico</label>
                  <input type="email" id="email" required className="w-full px-4 py-3 bg-brand-dark rounded-lg border border-brand-card-hover text-white focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all placeholder-gray-600" placeholder="ejemplo@correo.com" />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-brand-text mb-2">Asunto (Opcional)</label>
                <input type="text" id="subject" className="w-full px-4 py-3 bg-brand-dark rounded-lg border border-brand-card-hover text-white focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all placeholder-gray-600" placeholder="Servicio de interés" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-brand-text mb-2">Mensaje</label>
                <textarea id="message" rows="4" required className="w-full px-4 py-3 bg-brand-dark rounded-lg border border-brand-card-hover text-white focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all resize-none placeholder-gray-600" placeholder="Describe tu proyecto o consulta..."></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#25D366] text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#1EBE5D] transition-colors shadow-lg"
              >
                Enviar a WhatsApp <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
