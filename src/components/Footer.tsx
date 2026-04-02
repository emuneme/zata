import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative bg-navy text-white overflow-hidden">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-heading font-bold">CS</span>
              </div>
              <span className="font-heading font-bold text-lg">ZATA</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Soluções profissionais de compliance, certificação e consultoria corporativa para empresas em crescimento.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-heading font-bold text-sm mb-4 uppercase tracking-wider">Navegação</h4>
            <div className="flex flex-col gap-2">
              {["Início", "Serviços", "Sobre", "Contacto"].map((link) => (
                <a key={link} href="/" className="text-white/60 hover:text-white transition-smooth text-sm">
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-heading font-bold text-sm mb-4 uppercase tracking-wider">Serviços</h4>
            <div className="flex flex-col gap-2">
              {["Normas ISO", "Consultoria", "Auditoria", "Formação"].map((s) => (
                <a key={s} href="/" className="text-white/60 hover:text-white transition-smooth text-sm">
                  {s}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white font-heading font-bold text-sm mb-4 uppercase tracking-wider">Contacto</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a href="tel:+258846247037" className="text-white/60 hover:text-white transition-smooth flex items-center gap-2">
                <Phone size={14} />
                +258 846 247 037
              </a>
              <a href="mailto:info@compliancesolutions.co.mz" className="text-white/60 hover:text-white transition-smooth flex items-center gap-2 break-all">
                <Mail size={14} />
                info@compliancesolutions.co.mz
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-white/50 text-xs">
          <p>© {new Date().getFullYear()} ZATA - Compliance Solutions. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            {[
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Twitter, label: "Twitter" },
              { icon: Instagram, label: "Instagram" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="/"
                aria-label={label}
                className="w-8 h-8 rounded border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-smooth"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Top Border Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary" />
    </footer>
  );
};

export default Footer;
