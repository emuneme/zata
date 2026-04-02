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
    title: (
      <>
        Soluções de compliance que certificam <span className="text-gradient">pessoas</span>, máquinas e empresas
      </>
    ),
    subtitle:
      "Desenvolvemos e implementamos soluções abrangentes para certificação ISO, formação corporativa e conformidade operacional.",
  },
  {
    image: heroBg2,
    badge: "Certificação ISO",
    title: (
      <>
        Certificação que <span className="text-gradient">transforma</span> negócios
      </>
    ),
    subtitle:
      "Ajudamos empresas no processo de implementação dos padrões internacionais de gestão para conquistarem a certificação.",
  },
  {
    image: heroBg3,
    badge: "Auditoria & Formação",
    title: (
      <>
        Excelência em{" "}
        <span className="text-gradient">qualidade</span> e conformidade
      </>
    ),
    subtitle:
      "Avaliação sistemática e formação corporativa para melhorar a eficiência e eficácia da sua empresa.",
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
    <section id="inicio" className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden">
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

      {/* Overlays */}
      <div className="absolute inset-0 gradient-hero opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-[500px] h-[500px] rounded-full border border-teal/10 opacity-40" />
      <div className="absolute top-32 right-32 w-[400px] h-[400px] rounded-full border border-teal/5 opacity-30" />
      <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-teal/5 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 h-full flex items-center">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-dark text-teal-glow text-sm font-medium mb-8">
                <Shield size={14} />
                {slide.badge}
              </span>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-primary-foreground leading-[1.1] mb-7">
                {slide.title}
              </h1>

              <p className="text-primary-foreground/65 text-lg sm:text-xl max-w-xl mb-10 font-body leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#servicos"
                  className="group gradient-teal text-primary-foreground px-8 py-4 rounded-xl font-semibold text-base hover:shadow-glow transition-all duration-300 flex items-center gap-2"
                >
                  Nossos Serviços
                  <ChevronRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </a>
                <a
                  href="#contactos"
                  className="border-2 border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-base hover:bg-primary-foreground/10 hover:border-primary-foreground/30 transition-all duration-300"
                >
                  Fale Connosco
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 flex gap-10"
          >
            {[
              { icon: Award, label: "Certificações", value: "50+" },
              { icon: TrendingUp, label: "Clientes", value: "100+" },
              { icon: Shield, label: "Auditorias", value: "200+" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal/15 flex items-center justify-center">
                  <stat.icon className="text-teal-glow" size={18} />
                </div>
                <div>
                  <div className="text-primary-foreground font-heading font-bold text-xl leading-none">
                    {stat.value}
                  </div>
                  <div className="text-primary-foreground/40 text-xs font-body mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-10 right-6 sm:right-10 z-20 flex items-center gap-3">
        <button
          onClick={prev}
          className="w-11 h-11 rounded-full glass-dark flex items-center justify-center text-primary-foreground/70 hover:text-teal-glow transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="group relative h-2 rounded-full overflow-hidden transition-all duration-500"
              style={{ width: i === current ? 32 : 8 }}
              aria-label={`Go to slide ${i + 1}`}
            >
              <div className="absolute inset-0 bg-primary-foreground/20 rounded-full" />
              {i === current && (
                <motion.div
                  className="absolute inset-0 gradient-teal rounded-full"
                  layoutId="activeDot"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={next}
          className="w-11 h-11 rounded-full glass-dark flex items-center justify-center text-primary-foreground/70 hover:text-teal-glow transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-10 left-6 sm:left-10 z-20">
        <span className="text-primary-foreground/30 font-heading text-sm tracking-widest">
          <span className="text-teal-glow font-bold text-lg">{String(current + 1).padStart(2, "0")}</span>
          {" / "}
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
