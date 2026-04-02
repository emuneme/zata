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
          : "bg-gradient-to-b from-navy/60 to-transparent py-6"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo - Centered on desktop */}
          <motion.a
            href="#inicio"
            className="absolute left-1/2 transform -translate-x-1/2 md:relative md:translate-x-0 md:left-0 flex items-center gap-3 group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-11 h-11 rounded-xl gradient-teal flex items-center justify-center shadow-glow group-hover:shadow-lg transition-all">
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
          </motion.a>
          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center justify-center flex-1"> 
            <div className="flex items-center gap-1 rounded-2xl bg-navy/40 backdrop-blur-md border border-teal/10 px-2 py-1"> 
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="text-primary-foreground/70 hover:text-primary-foreground px-5 py-2.5 rounded-xl hover:bg-teal/10 transition-all text-sm font-semibold relative group"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-teal group-hover:w-4/5 transition-all duration-300 rounded-full"></span>
                </motion.a>
              ))}
            </div>
          </div>
          {/* Desktop CTA Button */}
          <motion.a
            href="#contactos"
            className="hidden md:block ml-auto gradient-teal text-primary-foreground px-7 py-2.5 rounded-xl text-sm font-semibold hover:shadow-glow transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Fale Connosco
          </motion.a>
          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-primary-foreground p-2 rounded-lg hover:bg-primary-foreground/10 transition-colors ml-auto"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-navy/95 backdrop-blur-2xl rounded-2xl border border-teal/10 overflow-hidden"
            >
              <div className="flex flex-col gap-2 p-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-teal/10 rounded-xl px-5 py-3 transition-all text-base font-semibold text-center"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contactos"
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="mt-2 gradient-teal text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold text-center hover:shadow-glow transition-all"
                >
                  Fale Connosco
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;