import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Send, Clock, Globe } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  { icon: MapPin, label: "Endereço", value: "Rua Timor Leste, Bairro Central C, N.58, Kampfumo, Maputo Cidade", color: "bg-teal/10 text-teal" },
  { icon: Mail, label: "Email", value: "info@compliancesolutions.co.mz", color: "bg-teal/10 text-teal" },
  { icon: Phone, label: "Telefone", value: "+258 82 624 7037 / +258 84 624 7037", color: "bg-teal/10 text-teal" },
  { icon: Globe, label: "Website", value: "www.compliancesolutions.co.mz", color: "bg-teal/10 text-teal" },
  { icon: Clock, label: "Horário", value: "Segunda a Sexta, 8h – 17h", color: "bg-teal/10 text-teal" },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contactos" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-teal/3 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-teal font-semibold text-sm tracking-widest uppercase mb-3 px-3 py-1 bg-teal/10 rounded-full">
            Contactos
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Entre em Contacto
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Estamos à disposição para esclarecer dúvidas e atender a suas necessidades.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-4 p-5 bg-card rounded-2xl border border-border hover:border-teal/20 hover:shadow-card transition-all duration-300"
              >
                <div className={`w-12 h-12 shrink-0 rounded-xl ${item.color} flex items-center justify-center`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="text-foreground text-sm font-medium">
                    {item.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card rounded-2xl border border-border p-8 shadow-card space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">Nome</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal/40 transition-all placeholder:text-muted-foreground/50"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal/40 transition-all placeholder:text-muted-foreground/50"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Assunto</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal/40 transition-all placeholder:text-muted-foreground/50"
                placeholder="Assunto da mensagem"
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Mensagem</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3.5 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal/40 transition-all resize-none placeholder:text-muted-foreground/50"
                placeholder="Como podemos ajudar?"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto gradient-teal text-primary-foreground px-10 py-4 rounded-xl font-semibold text-sm hover:shadow-glow transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Send size={16} />
              Enviar Mensagem
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
