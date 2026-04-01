const Footer = () => {
  return (
    <footer className="gradient-hero py-12 border-t border-primary-foreground/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg gradient-teal flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-sm">CS</span>
            </div>
            <div>
              <span className="text-primary-foreground font-heading font-semibold block leading-tight">
                Compliance Solutions
              </span>
              <span className="text-teal-glow text-xs">Consultoria & Outsourcing</span>
            </div>
          </div>

          <div className="flex gap-6 text-sm">
            {["Início", "Serviços", "Sobre Nós", "Contactos"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s/g, "").replace("í", "i")}`}
                className="text-primary-foreground/50 hover:text-teal-glow transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} Compliance Solutions. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
