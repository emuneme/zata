import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Contactos", href: "#contactos" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-2xl shadow-elevated py-3"
          : "bg-gradient-to-b from-navy/60 to-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <span className="text-primary-foreground font-heading font-bold text-lg">CS</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-primary-foreground font-heading font-semibold text-lg leading-tight block">
              Compliance Solutions
            </span>
            <span className="text-teal-glow text-[10px] font-body tracking-[0.2em] uppercase">
              Consultoria & Outsourcing
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-primary-foreground/70 hover:text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary-foreground/5 transition-all text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contactos"
            className="ml-3 gradient-teal text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold hover:shadow-glow transition-all duration-300"
          >
            Fale Connosco
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-primary-foreground p-2 rounded-lg hover:bg-primary-foreground/10 transition-colors"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy/98 backdrop-blur-2xl border-t border-teal/10"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/5 rounded-lg px-4 py-3 transition-all text-base font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contactos"
                onClick={() => setMobileOpen(false)}
                className="mt-2 gradient-teal text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold text-center"
              >
                Fale Connosco
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
