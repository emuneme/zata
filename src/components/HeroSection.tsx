import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Shield, Award, TrendingUp } from "lucide-react";
import heroBg1 from "@/assets/cert-maquinas.png";
import heroBg2 from "@/assets/consultoria ambiental.png";
import heroBg3 from "@/assets/hero-slide3.png";

const slides = [
  {
    image: heroBg1,
    badge: "ZATA - Compliance Solutions",
    title: "Soluções de Compliance para Empresas Modernas",
    subtitle:
      "Certificações ISO, conformidade operacional e formação especializada que levam sua empresa ao próximo nível.",
  },
  {
    image: heroBg2,
    badge: "Certificação ISO",
    title: "Implementação de Normas Internacionais",
    subtitle:
      "Processo estruturado e eficiente para conquistar suas certificações de gestão de qualidade.",
  },
  {
    image: heroBg3,
    badge: "Consultoria & Auditoria",
    title: "Conformidade Operacional Garantida",
    subtitle:
      "Auditorias sistemáticas e consultoria integrada para otimizar processos e garantir conformidade.",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section id="inicio" className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden bg-navy">
      {/* Background Image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Professional Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent" />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 h-full flex items-center">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <motion.span 
                className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold rounded-lg mb-8"
              >
                {slide.badge}
              </motion.span>

              <motion.h1 
                className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
              >
                {slide.title}
              </motion.h1>

              <motion.p 
                className="text-white/80 text-lg sm:text-xl max-w-2xl mb-10 font-body leading-relaxed"
              >
                {slide.subtitle}
              </motion.p>

              <motion.div 
                className="flex flex-wrap gap-4"
              >
                <a
                  href="#servicos"
                  className="group gradient-primary text-white px-8 py-3 rounded-lg font-semibold text-base hover:shadow-lg transition-smooth flex items-center gap-2"
                >
                  Nossos Serviços
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#contactos"
                  className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold text-base hover:bg-white/10 transition-smooth"
                >
                  Contacte-nos
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20 grid grid-cols-3 gap-10 pt-12 border-t border-white/20"
          >
            {[
              { label: "Certificações", value: "50+" },
              { label: "Clientes", value: "100+" },
              { label: "Auditorias", value: "200+" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm font-body">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-smooth"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded transition-all ${
                i === current ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-smooth"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
