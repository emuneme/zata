import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import complianceLogo from "@/assets/compliance-logo.svg";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre nós", href: "#about-us" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contacto", href: "#contactos" },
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-md shadow-md border-b border-slate-200/20 py-3"
          : "bg-navy/80 backdrop-blur-sm py-4 border-b border-transparent"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#inicio"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-white font-heading font-bold text-sm">CS</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-heading font-bold text-base block leading-tight">ZATA</span>
              <span className="text-slate-300 text-[9px] tracking-wider font-semibold">Compliance</span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center gap-1 rounded-lg bg-white/5 border border-white/10 px-2 py-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white px-4 py-2 text-sm font-semibold rounded transition-smooth"
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <motion.a
            href="#contactos"
            className="hidden md:block ml-auto gradient-primary text-white px-6 py-2 rounded-lg text-sm font-semibold hover:shadow-md transition-smooth"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contacte-nos
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors ml-auto"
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
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-navy/95 rounded-lg border border-white/10 mt-4 overflow-hidden"
            >
              <div className="flex flex-col gap-2 p-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-white/70 hover:text-white px-4 py-2 text-sm font-semibold hover:bg-white/5 rounded transition-smooth"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contactos"
                  onClick={() => setMobileOpen(false)}
                  className="gradient-primary text-white px-4 py-2 rounded text-sm font-semibold text-center mt-2"
                >
                  Contacte-nos
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
