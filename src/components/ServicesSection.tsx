import { motion } from "framer-motion";
import { Award, BookOpen, Search, Cog, Users, Monitor, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Award,
    title: "Certificação de Empresas",
    desc: "Ajudamos as empresas no processo de implementação dos padrões internacionais de gestão, de modo a conquistarem a certificação.",
    color: "from-teal to-teal-glow",
  },
  {
    icon: BookOpen,
    title: "Formação Corporativa",
    desc: "Dotamos os formandos com habilidades e conhecimentos para melhorar o desempenho empresarial em um ambiente colaborativo.",
    color: "from-teal-light to-teal",
  },
  {
    icon: Search,
    title: "Auditoria Interna",
    desc: "Fazemos avaliação sistemática e independente de processos para melhorar a eficiência e eficácia da empresa.",
    color: "from-teal-glow to-teal-light",
  },
  {
    icon: Cog,
    title: "Certificação de Máquinas",
    desc: "Verificação de conformidade com padrões de segurança e desempenho para garantir a qualidade das máquinas e equipamentos.",
    color: "from-teal to-teal-glow",
  },
  {
    icon: Users,
    title: "Certificação de Operadores",
    desc: "Dotamos os operadores com habilidades e competências para operação segura e eficiente das máquinas e equipamentos.",
    color: "from-teal-light to-teal",
  },
  {
    icon: Monitor,
    title: "Consultoria Informática",
    desc: "Assessoria em tecnologia da informação para melhorar o desempenho empresarial, reduzindo custos e optimizando processos.",
    color: "from-teal-glow to-teal-light",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-28 bg-warm relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, hsl(195 80% 36%) 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <div>
            <span className="inline-block text-teal font-semibold text-sm tracking-widest uppercase mb-3 px-3 py-1 bg-teal/10 rounded-full">
              O que fazemos
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Nossos Serviços
            </h2>
          </div>
          <p className="text-muted-foreground max-w-lg text-base leading-relaxed">
            Oferecemos soluções integradas e sustentáveis que agregam valor e promovem a inovação.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-card rounded-2xl p-7 border border-border hover:border-teal/30 hover:shadow-elevated transition-all duration-500 hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-teal/0 group-hover:bg-teal/5 rounded-full blur-3xl transition-all duration-700" />

              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-105 group-hover:shadow-glow transition-all duration-300`}>
                  <service.icon className="text-primary-foreground" size={24} />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-3 group-hover:text-teal transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                  {service.desc}
                </p>
                <div className="flex items-center gap-1 text-teal text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Saiba mais <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
