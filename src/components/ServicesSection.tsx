import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Search, Cog, Users, Monitor, ArrowRight, Check } from "lucide-react";
import aboutImage from "@/assets/formacao-operadores.png";
import heroBg1 from "@/assets/certificacao de operadores.png";
import heroBg2 from "@/assets/consultoria ambiental.png";
import heroBg3 from "@/assets/normas iso.png";
import certificacaoMaquinasImage from "@/assets/cert-maquinas.png";
import formacaocorporativaImage from "@/assets/formacao corporativa.png";


const services = [
  {
    id: "iso",
    icon: Award,
    title: "Implementação de Normas ISO",
    description: "Implementamos normas internacionais de gestão para preparar sua empresa para certificações e concorrência de alto nível.",
    items: [
      "Gestão da Qualidade (ISO 9001-2015)",
      "Gestão Ambiental (ISO 14001-2015)",
      "Gestão de Segurança Alimentar (ISO 22000-2018)",
      "Segurança Rodoviária (ISO 39001-2012)",
    ],
    image: heroBg3,
  },
  {
    id: "consultoria-ambiental",
    icon: Search,
    title: "Consultoria Ambiental",
    description: "Nossa equipe de especialistas oferece soluções ambientais integradas, personalizadas para atender à realidade do seu setor, garantindo conformidade ambiental enquanto otimiza recursos e fortalece sua imagem no mercado.",
    items: [
      "Licenciamento Ambiental: LP, LI e LO",
      "Estudos e Relatórios de Impacto Ambiental (EIA/RIMA, PCA, RCA)",
      "Gestão de Resíduos Sólidos (PGRS)",
      "Auditoria e Conformidade Legal",
    ],
    image: heroBg2,
  },
  {
    id: "formacao-corporativa",
    icon: BookOpen,
    title: "Formação Corporativa",
    description: "Oferecemos treinamentos corporativos que aprimoram o conhecimento e as habilidades de colaboradores e líderes.",
    items: [
      "Gestão de Projetos",
      "Operação de Máquinas e Equipamentos",
      "Sistemas de Gestão da Qualidade e Segurança",
      "Saúde e Segurança Ocupacional",
    ],
    image: formacaocorporativaImage,
  },
  {
    id: "certificacao-operadores",
    icon: Users,
    title: "Certificação de Operadores",
    description: "Certificamos operadores por meio de testes teóricos e práticos, alinhados à ILO R164 e NR-12.",
    items: [
      "Avaliação técnica e operacional",
      "Conhecimento dos componentes da máquina",
      "Uso correto de EPIs e EPCs",
      "Ação em situações de emergência",
    ],
    image: heroBg1,
  },
  {
    id: "formacao-operadores",
    icon: Monitor,
    title: "Formação de Operadores",
    description: "Preparação prática e teórica para operadores atuarem de forma segura e eficiente em máquinas e equipamentos.",
    items: [
      "Treinamento teórico e prático",
      "Preenchimento de check-lists",
      "Segurança operacional",
      "Práticas de manutenção básica",
    ],
    image: aboutImage,
  },
  {
    id: "certificacao-maquinas",
    icon: Cog,
    title: "Certificação de Máquinas e Equipamentos",
    description: "Garantimos conformidade funcional e normas de saúde, segurança e meio ambiente para máquinas e equipamentos.",
    items: [
      "Verificação de integridade funcional",
      "Conformidade de segurança",
      "Requisitos ambientais",
      "Relatórios de conformidade",
    ],
    image: certificacaoMaquinasImage,
  },
];

const ServicesSection = () => {
  const defaultServiceIndex = services.findIndex((service) => service.id === "certificacao-maquinas");
  const [activeIndex, setActiveIndex] = useState(defaultServiceIndex >= 0 ? defaultServiceIndex : 0);
  const [imageHovered, setImageHovered] = useState(false);
  const activeService = services[activeIndex];

  const getColorClass = (index) => {
    const colors = ["purple", "coral", "aqua", "purple", "coral", "aqua"];
    return colors[index % colors.length];
  };

  const getGradientClass = (color) => {
    switch(color) {
      case "coral": return "gradient-coral";
      case "aqua": return "gradient-aqua";
      default: return "gradient-primary";
    }
  };

  return (
    <section id="servicos" className="relative overflow-hidden py-32 bg-premium-light">
      {/* Decorative Background Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-organic border border-purple/10 opacity-40"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-organic-2 bg-gradient-to-tr from-coral/8 to-aqua/8 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="pointer-events-none absolute top-1/3 right-1/3 w-72 h-72 rounded-organic-3 bg-gradient-to-bl from-purple/10 to-coral/10 blur-2xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <motion.span 
            className="inline-flex items-center justify-center rounded-full border border-purple/20 bg-gradient-to-r from-purple/10 to-coral/10 px-6 py-3 text-sm font-bold uppercase tracking-[0.4em] text-purple gap-2"
          >
            ✨ Portfólio Completo
          </motion.span>
          <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mt-8 mb-6 bg-gradient-to-r from-purple via-coral to-aqua bg-clip-text text-transparent">
            Soluções Premium
          </h2>
          <p className="mx-auto text-slate-700 max-w-3xl text-lg sm:text-xl leading-relaxed font-body">
            Seis linhas estratégicas de consultoria, certificação e formação que transformam empresas e elevam a conformidade operacional.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.8fr_0.95fr] lg:items-stretch mb-8">
          {/* Featured Service Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className={`relative h-full rounded-3xl overflow-hidden glass-premium border backdrop-blur-3xl p-12 hover-lift ${getGradientClass(getColorClass(activeIndex))} shadow-elevated`}
            style={{
              background: `linear-gradient(135deg, hsl(0 0% 100% / 0.98), hsl(0 0% 100% / 0.92))`,
            }}
          >
            {/* Top Accent */}
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-5 blur-3xl" />

            <div className="relative z-10">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className={`p-4 rounded-2xl ${
                  getColorClass(activeIndex) === "coral" ? "bg-coral/15 text-coral" :
                  getColorClass(activeIndex) === "aqua" ? "bg-aqua/15 text-aqua-light" :
                  "bg-purple/15 text-purple"
                }`}>
                  <activeService.icon size={28} />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Destaque</span>
              </motion.div>

              <motion.h3 
                layout
                className="font-heading text-4xl sm:text-5xl font-bold text-dark mb-5 leading-tight"
              >
                {activeService.title}
              </motion.h3>

              <motion.p 
                layout
                className="text-slate-700 leading-8 text-lg mb-10 font-body"
              >
                {activeService.description}
              </motion.p>

              {/* Items Grid */}
              <div className="grid gap-4 mb-10">
                {activeService.items.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-100"
                  >
                    <Check size={20} className="text-aqua mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Image */}
              <motion.div
                layout
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 group"
              >
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className={`w-full h-80 object-cover object-center transition-all duration-700 ease-out ${
                    imageHovered ? "scale-100 brightness-100" : "scale-110 brightness-75"
                  }`}
                  onMouseEnter={() => setImageHovered(true)}
                  onMouseLeave={() => setImageHovered(false)}
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-tr from-dark/40 to-transparent transition-opacity duration-500 ${
                    imageHovered ? "opacity-0" : "opacity-40"
                  }`}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="space-y-3 h-fit"
          >
            {services.map((service, index) => {
              const color = getColorClass(index);
              const bgColor = color === "coral" ? "bg-coral/8 border-coral/20" :
                              color === "aqua" ? "bg-aqua/8 border-aqua/20" :
                              "bg-purple/8 border-purple/20";
              const textColor = color === "coral" ? "text-coral" :
                                color === "aqua" ? "text-aqua" :
                                "text-purple";

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full rounded-2xl border px-6 py-5 text-left transition-all duration-300 group ${
                    activeIndex === index
                      ? `${bgColor} shadow-elevated border-2 ${textColor === "text-coral" ? "border-coral/40" : textColor === "text-aqua" ? "border-aqua/40" : "border-purple/40"}`
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <motion.div 
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        activeIndex === index ? bgColor : "bg-slate-100"
                      } ${textColor} flex-shrink-0`}
                      whileHover={{ rotate: 10 }}
                    >
                      <service.icon size={20} />
                    </motion.div>
                    <div className="flex-1">
                      <h5 className={`text-sm font-bold tracking-tight leading-snug ${
                        activeIndex === index ? textColor : "text-slate-900"
                      }`}>
                        {service.title}
                      </h5>
                    </div>
                    {activeIndex === index && (
                      <motion.div
                        layoutId="indicator"
                        className={`w-2 h-2 rounded-full ${
                          color === "coral" ? "bg-coral" :
                          color === "aqua" ? "bg-aqua" :
                          "bg-purple"
                        }`}
                      />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
