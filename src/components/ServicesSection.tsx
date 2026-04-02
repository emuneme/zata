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

  return (
    <section id="servicos" className="relative overflow-hidden py-28 bg-surface-glass">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(190,100%,40%,0.12),_transparent_55%)]" />
      <div className="pointer-events-none absolute right-10 top-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute left-10 bottom-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Nossos serviços
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-primary mt-6 mb-4">
            O que oferecemos
          </h2>
          <p className="mx-auto text-slate-600 max-w-2xl text-base sm:text-lg leading-relaxed">
            Um portfólio focado em soluções reais, desenhado para aumentar eficiência, conformidade e crescimento.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.6fr_0.9fr] lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-[0_40px_100px_-70px_rgba(15,79,124,0.18)]"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-primary">
                  Serviço em destaque
                </span>
                <h3 className="font-heading text-4xl text-slate-900 font-bold mt-6 mb-5">
                  {activeService.title}
                </h3>
                <p className="text-slate-600 leading-8 text-base sm:text-lg">
                  {activeService.description}
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr] items-start">
              <div className="grid gap-4">
                {activeService.items.map((item) => (
                  <div key={item} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className={`h-full min-h-[320px] w-full object-cover object-center transition-all duration-500 ease-out ${
                    imageHovered ? "scale-100 brightness-100" : "scale-110 brightness-75"
                  }`}
                  onMouseEnter={() => setImageHovered(true)}
                  onMouseLeave={() => setImageHovered(false)}
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-navy transition-opacity duration-500 ${
                    imageHovered ? "opacity-0" : "opacity-35"
                  }`}
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {services.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`w-full rounded-[1.75rem] border px-5 py-5 text-left transition duration-300 ${
                  activeIndex === index
                    ? "border-primary/20 bg-primary/10 text-primary shadow-[0_20px_60px_-40px_rgba(19,158,164,0.28)]"
                    : "border-slate-200 bg-white hover:border-primary/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary shadow-sm">
                    <service.icon size={20} />
                  </div>
                  <div>
                    <h5 className="text-base font-semibold text-slate-900">{service.title}</h5>
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
