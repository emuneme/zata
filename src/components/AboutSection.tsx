import { motion } from "framer-motion";
import { Target, Eye, Heart, CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/about-img.jpg";

const pillars = [
  {
    icon: Target,
    title: "Missão",
    text: "Apoiar empresas a melhorar seus processos, optimizar recursos e aumentar sua competitividade por meio de soluções de consultoria personalizadas.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser uma empresa líder em consultoria, comprometida com a excelência em nossos serviços e o sucesso de nossos clientes.",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Qualidade, Integridade, Comprometimento e Inovação são os pilares que orientam todas as nossas acções.",
  },
];

const values = [
  "Fornecer serviços de qualidade que excedam expectativas",
  "Manter altos padrões éticos em todas as interações",
  "Trabalhar em estreita colaboração com nossos clientes",
  "Desenvolver soluções criativas e inovadoras",
];

const AboutSection = () => {
  return (
    <section id="sobre" className="relative overflow-hidden">
      {/* Top: About + Image */}
      <div className="py-28 gradient-hero relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(195_80%_36%/0.1),transparent_60%)]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block text-teal-glow font-semibold text-sm tracking-widest uppercase mb-4 px-3 py-1 bg-teal/10 rounded-full">
                Sobre nós
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
                ZATA-Compliance
                <br />
                <span className="text-gradient">Solutions</span>
              </h2>
              <p className="text-primary-foreground/65 leading-relaxed mb-6 text-base">
                Somos uma empresa de consultoria especializada em implementação de normas ISO, auditoria e formação corporativa. Nosso objetivo é ajudar nossos clientes a alcançarem o sucesso em seus negócios.
              </p>
              <p className="text-primary-foreground/65 leading-relaxed mb-8 text-base">
                Guiados por nossos valores de ética, transparência e inovação, estamos comprometidos com a excelência em nossos serviços.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {values.map((v) => (
                  <div key={v} className="flex items-start gap-2.5">
                    <CheckCircle2 className="text-teal-glow shrink-0 mt-0.5" size={16} />
                    <span className="text-primary-foreground/60 text-sm leading-snug">{v}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Image with decorative frame */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-3xl border border-teal/10 -rotate-2" />
              <div className="absolute -inset-4 rounded-3xl border border-teal/5 rotate-1" />
              <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={aboutImg}
                  alt="Equipa Compliance Solutions em sessão de formação"
                  className="w-full h-[400px] lg:h-[480px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 glass-dark rounded-xl px-6 py-4">
                <div className="text-teal-glow font-heading font-bold text-2xl">10+</div>
                <div className="text-primary-foreground/60 text-xs">Anos de experiência</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mission/Vision/Values cards */}
      <div className="py-20 gradient-hero relative border-t border-teal/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative p-8 rounded-2xl bg-primary-foreground/[0.03] border border-primary-foreground/10 hover:border-teal/30 hover:bg-primary-foreground/[0.06] transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl gradient-teal flex items-center justify-center mb-5 group-hover:shadow-glow transition-shadow duration-300">
                  <pillar.icon className="text-primary-foreground" size={24} />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="text-primary-foreground/55 text-sm leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* ISO banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16 relative overflow-hidden rounded-2xl gradient-teal p-10 sm:p-14"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary-foreground/10 rounded-full blur-[100px]" />
            <div className="relative z-10 max-w-3xl">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground mb-4">
                Sabes qual é a vantagem da sua empresa estar certificada?
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Certificar uma empresa com a norma ISO significa que ela estabeleceu um sistema de gestão da qualidade baseado em padrões internacionais reconhecidos. Essa certificação traz melhoria da qualidade, aumento da competitividade e redução de custos operacionais.
              </p>
              <a
                href="#contactos"
                className="inline-flex items-center gap-2 mt-6 bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                Saiba mais sobre certificação
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
