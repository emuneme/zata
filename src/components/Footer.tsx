import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Main footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-teal-light flex items-center justify-center shadow-glow">
                <span className="text-navy font-heading font-bold text-lg">CS</span>
              </div>
              <div>
                <span className="text-white font-heading font-semibold block leading-tight">
                  Compliance Solutions
                </span>
                <span className="text-teal-glow text-[10px] tracking-[0.2em] uppercase">
                  Consultoria & Outsourcing
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Soluções integradas e sustentáveis que agregam valor e promovem a inovação.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm mb-5 uppercase tracking-wider">
              Navegação
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Início", href: "#inicio" },
                { label: "Serviços", href: "#servicos" },
                { label: "Sobre Nós", href: "#about-us" },
                { label: "Contactos", href: "#contactos" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-teal-light transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm mb-5 uppercase tracking-wider">
              Serviços
            </h4>
            <div className="flex flex-col gap-3">
              {["Certificação ISO", "Formação Corporativa", "Auditoria Interna", "Consultoria IT"].map((s) => (
                <a key={s} href="#servicos" className="text-white/70 hover:text-teal-light transition-colors text-sm">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm mb-5 uppercase tracking-wider">
              Contacto
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-teal-light shrink-0 mt-0.5" size={15} />
                <span className="text-white/70 text-sm">Rua Timor Leste n.° 58, 4° andar</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-teal-light shrink-0" size={15} />
                <span className="text-white/70 text-sm">info@compliancesolutions.co.mz</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-teal-light shrink-0" size={15} />
                <span className="text-white/70 text-sm">+258 846 247 037</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/60 text-xs">
            © {new Date().getFullYear()} Compliance Solutions Lda. Todos os direitos reservados.
          </p>
          <p className="text-white/60 text-xs">
            Maputo, Moçambique
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
