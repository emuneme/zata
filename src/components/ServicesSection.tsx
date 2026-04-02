import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Search, Cog, Users, Monitor, Check } from "lucide-react";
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

  return (
    <section id="servicos" className="relative overflow-hidden py-20 bg-white">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-6 leading-tight">
            Nossos Serviços
          </h2>
          <p className="text-slate-600 max-w-2xl text-base sm:text-lg leading-relaxed font-body">
            Soluções completas de consultoria, certificação e conformidade operacional para empresas de todos os segmentos.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-stretch">
          {/* Featured Service Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-slate-200 bg-white p-10 shadow-md hover:shadow-lg transition-smooth"
          >
            {/* Service Header */}
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-slate-100">
              <div className="p-3 rounded-lg bg-slate-50">
                <activeService.icon size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-1">
                  {activeService.title}
                </h3>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Serviço em destaque</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-700 leading-7 text-base mb-8 font-body">
              {activeService.description}
            </p>

            {/* Items */}
            <div className="space-y-3 mb-10">
              {activeService.items.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={12} className="text-primary" />
                  </div>
                  <span className="text-slate-700 text-sm leading-6">{item}</span>
                </div>
              ))}
            </div>

            {/* Image */}
            <div className="relative rounded-lg overflow-hidden bg-slate-100 h-64">
              <img
                src={activeService.image}
                alt={activeService.title}
                className={`w-full h-full object-cover transition-all duration-500 ${
                  imageHovered ? "scale-100 brightness-100" : "scale-110 brightness-75"
                }`}
                onMouseEnter={() => setImageHovered(true)}
                onMouseLeave={() => setImageHovered(false)}
              />
            </div>
          </motion.div>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {services.map((service, index) => (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                whileHover={{ x: 4 }}
                className={`w-full rounded-lg px-6 py-4 text-left transition-smooth border ${
                  activeIndex === index
                    ? "bg-primary/5 border-primary shadow-md"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      activeIndex === index ? "bg-primary/10" : "bg-slate-100"
                    }`}
                  >
                    <service.icon
                      size={20}
                      className={activeIndex === index ? "text-primary" : "text-slate-600"}
                    />
                  </div>
                  <h5
                    className={`text-sm font-bold leading-snug ${
                      activeIndex === index ? "text-primary" : "text-slate-900"
                    }`}
                  >
                    {service.title}
                  </h5>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
