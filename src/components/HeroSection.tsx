import { motion } from "framer-motion";
import { ArrowDown, Shield, Award, TrendingUp } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60" />
      </div>

      {/* Floating shapes */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-teal/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-teal-glow/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal/15 border border-teal/30 text-teal-glow text-sm font-medium mb-8">
              <Shield size={14} />
              Consultoria & Outsourcing
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
          >
            Impulsionamos o{" "}
            <span className="text-gradient">sucesso</span>{" "}
            da sua empresa
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-primary-foreground/70 text-lg sm:text-xl max-w-xl mb-10 font-body leading-relaxed"
          >
            Somos uma equipa de jovens pronta para responder as necessidades da sua empresa com soluções integradas e sustentáveis.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#servicos"
              className="gradient-teal text-primary-foreground px-8 py-3.5 rounded-lg font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-teal/25"
            >
              Nossos Serviços
            </a>
            <a
              href="#sobre"
              className="border border-primary-foreground/20 text-primary-foreground px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-primary-foreground/5 transition-colors"
            >
              Saiba Mais
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { icon: Award, label: "Certificações ISO", value: "50+" },
              { icon: TrendingUp, label: "Empresas atendidas", value: "100+" },
              { icon: Shield, label: "Auditorias", value: "200+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="text-teal-glow mx-auto mb-2" size={20} />
                <div className="text-primary-foreground font-heading font-bold text-2xl">{stat.value}</div>
                <div className="text-primary-foreground/50 text-xs font-body">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ArrowDown className="text-primary-foreground/40" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
