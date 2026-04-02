import { Mail, Phone, MapPin, ArrowRight, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-dark text-white">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-40">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -right-40 w-80 h-80 rounded-organic border border-aqua/10"
        />
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-0 -left-20 w-60 h-60 rounded-organic-2 bg-gradient-to-tr from-purple/10 to-coral/10 blur-3xl"
        />
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div 
                whileHover={{ rotate: 12 }}
                className="w-12 h-12 rounded-2xl gradient-premium flex items-center justify-center shadow-glow-purple"
              >
                <span className="text-white font-heading font-bold text-lg">CS</span>
              </motion.div>
              <div>
                <span className="text-white font-heading font-bold text-lg block leading-tight">
                  ZATA
                </span>
                <span className="text-aqua-glow text-xs tracking-[0.2em] uppercase font-bold">
                  Compliance Solutions
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm font-body mb-6">
              Soluções premium de consultoria, certificação e conformidade que transformam empresas em líderes do mercado.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
              ].map(({ icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href="/"
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white/60 hover:text-aqua-glow hover:border-aqua/30 hover-glow-aqua transition-all"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-heading font-bold text-sm mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gradient-primary" />
              Navegação
            </h4>
            <div className="flex flex-col gap-3">
              {["Início", "Serviços", "Sobre Nós", "Contactos"].map((link) => (
                <motion.a
                  key={link}
                  href={"#" + link.toLowerCase().replace(/\s/g, "-")}
                  whileHover={{ x: 4 }}
                  className="text-white/60 hover:text-aqua-glow transition-colors text-sm font-body group flex items-center gap-2"
                >
                  {link}
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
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
            <h4 className="text-white font-heading font-bold text-sm mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gradient-coral" />
              Serviços
            </h4>
            <div className="flex flex-col gap-3">
              {["Normas ISO", "Consultoria Ambiental", "Formação Corporativa", "Certificação de Operadores"].map((s) => (
                <motion.a
                  key={s}
                  href="#servicos"
                  whileHover={{ x: 4 }}
                  className="text-white/60 hover:text-coral-light transition-colors text-sm font-body group flex items-center gap-2"
                >
                  {s}
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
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
            <h4 className="text-white font-heading font-bold text-sm mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-gradient-aqua" />
              Contacto
            </h4>
            <div className="flex flex-col gap-4">
              <motion.a
                href="tel:+258846247037"
                whileHover={{ x: 4 }}
                className="flex items-start gap-3 group"
              >
                <Phone className="text-aqua-glow shrink-0 mt-0.5" size={16} />
                <span className="text-white/60 group-hover:text-aqua-glow transition-colors text-sm font-body">
                  +258 846 247 037
                </span>
              </motion.a>
              <motion.a
                href="mailto:info@compliancesolutions.co.mz"
                whileHover={{ x: 4 }}
                className="flex items-start gap-3 group"
              >
                <Mail className="text-coral-light shrink-0 mt-0.5" size={16} />
                <span className="text-white/60 group-hover:text-coral-light transition-colors text-sm font-body break-all">
                  info@compliancesolutions.co.mz
                </span>
              </motion.a>
              <div className="flex items-start gap-3">
                <MapPin className="text-purple-glow shrink-0 mt-0.5" size={16} />
                <span className="text-white/60 text-sm font-body">
                  Rua Timor Leste n.° 58, 4º andar, Maputo, Moçambique
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
        />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 text-white/50 text-xs font-body"
        >
          <p>
            © {new Date().getFullYear()} <span className="font-bold text-white">ZATA - Compliance Solutions</span>. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <motion.a href="/" whileHover={{ x: 2 }} className="hover:text-aqua-glow transition-colors">
              Política de Privacidade
            </motion.a>
            <motion.a href="/" whileHover={{ x: 2 }} className="hover:text-aqua-glow transition-colors">
              Termos de Uso
            </motion.a>
            <motion.a href="/" whileHover={{ x: 2 }} className="hover:text-aqua-glow transition-colors">
              Cookies
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Animated Background Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple/30 to-transparent" />
    </footer>
  );
};

export default Footer;
