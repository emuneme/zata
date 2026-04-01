import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Missão",
    text: "Apoiar empresas a melhorar seus processos, optimizar recursos e aumentar sua competitividade por meio de soluções de consultoria personalizadas.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser uma empresa líder em consultoria, comprometida com a excelência em nossos serviços, o desenvolvimento de nossos colaboradores e o sucesso de nossos clientes.",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Qualidade, Integridade, Comprometimento e Inovação são os pilares que orientam todas as nossas acções e decisões.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(195_80%_36%/0.08),transparent_70%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-teal-glow font-semibold text-sm tracking-widest uppercase mb-3 block">
              Sobre nós
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              ZATA-Compliance Solutions
            </h2>
            <p className="text-primary-foreground/70 leading-relaxed mb-6">
              Somos uma empresa de consultoria especializada em implementação de normas ISO, auditoria e formação corporativa. Nosso objetivo é ajudar nossos clientes a alcançarem o sucesso em seus negócios, fornecendo soluções integradas e sustentáveis que agregam valor e promovem a inovação e o desenvolvimento económico e social.
            </p>
            <p className="text-primary-foreground/70 leading-relaxed">
              Guiados por nossos valores de ética, transparência e inovação, estamos comprometidos com a excelência em nossos serviços e o desenvolvimento de nossos colaboradores, visando sempre a satisfação de nossos clientes.
            </p>
          </motion.div>

          {/* Pillars */}
          <div className="space-y-5">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex gap-5 p-6 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm hover:bg-primary-foreground/8 transition-colors"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg gradient-teal flex items-center justify-center">
                  <pillar.icon className="text-primary-foreground" size={22} />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-primary-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-primary-foreground/60 text-sm leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ISO highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 p-8 sm:p-12 rounded-2xl border border-teal/20 bg-teal/5 backdrop-blur-sm"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
              Sabes qual é a vantagem da sua empresa estar certificada?
            </h3>
            <p className="text-primary-foreground/65 leading-relaxed">
              Certificar uma empresa com a norma ISO significa que ela estabeleceu um sistema de gestão da qualidade baseado em padrões internacionais reconhecidos. Essa certificação traz melhoria da qualidade, aumento da competitividade, redução de custos operacionais e conformidade com normas e regulamentações aplicáveis ao setor.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
