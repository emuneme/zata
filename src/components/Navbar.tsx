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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/80 backdrop-blur-xl shadow-elevated border-b border-white/10 py-3"
          : "bg-gradient-to-b from-dark/30 to-transparent backdrop-blur-md py-6 border-b border-transparent"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#inicio"
            className="absolute left-1/2 transform -translate-x-1/2 md:relative md:translate-x-0 md:left-0 flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              whileHover={{ rotate: 12 }}
              className="h-10 w-10 rounded-xl gradient-premium flex items-center justify-center shadow-glow-purple flex-shrink-0"
            >
              <span className="text-white font-heading font-bold text-lg">CS</span>
            </motion.div>
            <div className="hidden sm:block">
              <span className="text-white font-heading font-bold text-lg leading-tight block">
                ZATA
              </span>
              <span className="text-aqua-glow text-[9px] font-body tracking-[0.2em] uppercase font-bold">
                Compliance Solutions
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <motion.div 
              className={`flex items-center gap-1 rounded-2xl backdrop-blur-lg border px-2 py-1 transition-all duration-300 ${
                scrolled 
                  ? "bg-white/5 border-white/10 hover:border-purple/40" 
                  : "bg-white/3 border-white/5 hover:border-aqua/30"
              }`}
            >
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white px-5 py-2.5 rounded-xl hover:bg-white/10 transition-all text-sm font-bold relative group"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  custom={idx}
                >
                  {link.label}
                  <motion.span 
                    className="absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 rounded-full bg-gradient-premium group-hover:w-4/5 transition-all duration-300"
                    initial={{ width: 0 }}
                  />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.a
            href="#contactos"
            className="hidden md:block ml-auto gradient-primary text-white px-7 py-2.5 rounded-xl text-sm font-bold hover:shadow-glow-purple transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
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
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-gradient-primary/10 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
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
                    className="text-white/70 hover:text-aqua-glow hover:bg-white/10 rounded-xl px-5 py-3 transition-all text-base font-bold text-center"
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
                  className="mt-2 gradient-primary text-white px-6 py-3 rounded-xl text-sm font-bold text-center hover:shadow-glow-purple transition-all"
                >
                  Contacte-nos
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
