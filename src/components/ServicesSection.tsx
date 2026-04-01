import { motion } from "framer-motion";
import { Award, BookOpen, Search, Cog, Users, Monitor } from "lucide-react";

const services = [
  {
    icon: Award,
    title: "Certificação de Empresas",
    desc: "Ajudamos as empresas no processo de implementação dos padrões internacionais de gestão, de modo a conquistarem a certificação.",
  },
  {
    icon: BookOpen,
    title: "Formação Corporativa",
    desc: "Dotamos os formandos com habilidades e conhecimentos para melhorar o desempenho empresarial em um ambiente de aprendizagem colaborativo.",
  },
  {
    icon: Search,
    title: "Auditoria Interna",
    desc: "Fazemos avaliação sistemática e independente de processos para melhorar a eficiência e eficácia da empresa.",
  },
  {
    icon: Cog,
    title: "Certificação de Máquinas",
    desc: "Verificação de conformidade com padrões estabelecidos de segurança e desempenho para garantir a qualidade das máquinas e equipamentos.",
  },
  {
    icon: Users,
    title: "Certificação de Operadores",
    desc: "Dotamos os operadores com habilidades e competências necessárias para operação segura e eficiente das máquinas e equipamentos.",
  },
  {
    icon: Monitor,
    title: "Consultoria Informática",
    desc: "Assessoria em tecnologia da informação para melhorar o desempenho empresarial, reduzindo custos e optimizando processos.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-3 block">
            O que fazemos
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos soluções integradas e sustentáveis que agregam valor e promovem a inovação e o desenvolvimento económico e social.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass-card rounded-xl p-8 hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg gradient-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
