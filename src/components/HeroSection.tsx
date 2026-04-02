import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Shield, Award, TrendingUp, Sparkles } from "lucide-react";
import heroBg1 from "@/assets/cert-maquinas.png";
import heroBg2 from "@/assets/consultoria ambiental.png";
import heroBg3 from "@/assets/hero-slide3.png";

const slides = [
  {
    image: heroBg1,
    badge: "✨ ZATA - Compliance Solutions",
    title: (
      <>
        Soluções de compliance que <span className="text-gradient-premium">transformam negócios</span>
      </>
    ),
    subtitle:
      "Certificação ISO, conformidade operacional e formação especializada. Confiamos em precisão, inovação e excelência.",
    accentColor: "purple",
  },
  {
    image: heroBg2,
    badge: "🎯 Certificação ISO",
    title: (
      <>
        Implementação que <span className="text-gradient-coral">impulsiona resultados</span>
      </>
    ),
    subtitle:
      "Padrões internacionais de gestão que fortalecem sua competitividade e conformidade no mercado global.",
    accentColor: "coral",
  },
  {
    image: heroBg3,
    badge: "🔍 Auditoria & Formação",
    title: (
      <>
        Excelência operacional com <span className="text-gradient-aqua">qualidade garantida</span>
      </>
    ),
    subtitle:
      "Avaliação sistemática, formação corporativa e certificação de operadores para máxima eficiência.",
    accentColor: "aqua",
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
    <section id="inicio" className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden bg-dark">
      {/* Background images with crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Premium Gradient Overlays */}
      <div className="absolute inset-0 gradient-hero opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-dark via-dark/60 to-transparent" />

      {/* Decorative Organic Shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 right-10 w-[400px] h-[400px] rounded-organic border border-aqua/15 opacity-30"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-organic-2 bg-gradient-to-br from-purple/10 to-coral/10 blur-[100px]"
      />
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 right-1/4 w-[300px] h-[300px] rounded-organic-3 bg-gradient-to-bl from-coral/8 to-aqua/8 blur-3xl"
      />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 h-full flex items-center">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-dark backdrop-blur-xl border border-purple/20 text-white text-sm font-semibold mb-10 hover-glow-purple"
              >
                <Sparkles size={16} className="text-aqua-glow" />
                {slide.badge}
              </motion.span>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] mb-8 tracking-tight"
              >
                {slide.title}
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/70 text-lg sm:text-xl max-w-2xl mb-12 font-body leading-relaxed"
              >
                {slide.subtitle}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-5"
              >
                <a
                  href="#servicos"
                  className="group gradient-primary text-white px-9 py-5 rounded-2xl font-bold text-base hover:shadow-glow-purple hover-lift shadow-lg transition-all duration-300 flex items-center gap-3"
                >
                  Explorar Serviços
                  <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </a>
                <a
                  href="#contactos"
                  className="group border-2 border-white/30 text-white px-9 py-5 rounded-2xl font-bold text-base hover:border-aqua hover:bg-aqua/10 hover-glow-aqua hover-lift transition-all duration-300 backdrop-blur-sm"
                >
                  Contacte-nos
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20 grid grid-cols-3 gap-8 pt-12 border-t border-white/10"
          >
            {[
              { icon: Award, label: "Certificações", value: "50+", color: "purple" },
              { icon: TrendingUp, label: "Clientes", value: "100+", color: "coral" },
              { icon: Shield, label: "Auditorias", value: "200+", color: "aqua" },
            ].map((stat) => (
              <motion.div 
                key={stat.label}
                whileHover={{ y: -5 }}
                className="flex items-center gap-4"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-xl border ${
                  stat.color === "purple" ? "bg-purple/10 border-purple/20 text-purple-glow" :
                  stat.color === "coral" ? "bg-coral/10 border-coral/20 text-coral-light" :
                  "bg-aqua/10 border-aqua/20 text-aqua-glow"
                }`}>
                  <stat.icon size={20} />
                </div>
                <div>
                  <div className="text-white font-heading font-bold text-2xl leading-none">
                    {stat.value}
                  </div>
                  <div className="text-white/40 text-sm font-body mt-1">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-12 right-8 z-20 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-12 h-12 rounded-xl glass-dark flex items-center justify-center text-white/60 hover:text-aqua-glow hover-glow-aqua transition-all duration-300 hover-lift"
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Dots */}
        <div className="flex gap-2 px-4 py-2 rounded-full glass-dark backdrop-blur-xl">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="group relative h-2.5 rounded-full overflow-hidden transition-all duration-500"
              style={{ width: i === current ? 36 : 10 }}
              aria-label={`Go to slide ${i + 1}`}
            >
              <div className="absolute inset-0 bg-white/20 rounded-full" />
              {i === current && (
                <motion.div
                  className="absolute inset-0 gradient-premium rounded-full"
                  layoutId="activeDot"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={next}
          className="w-12 h-12 rounded-xl glass-dark flex items-center justify-center text-white/60 hover:text-aqua-glow hover-glow-aqua transition-all duration-300 hover-lift"
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-12 left-8 z-20">
        <span className="text-white/30 font-heading text-sm tracking-widest">
          <span className="text-aqua-glow font-bold text-xl">{String(current + 1).padStart(2, "0")}</span>
          <span className="text-white/40">{" / "}</span>
          <span className="text-white/40">{String(slides.length).padStart(2, "0")}</span>
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
