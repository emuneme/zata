import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Phone, CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/cert-maquinas.png";

const tabItems = [
  {
    id: "story",
    title: "Quem somos",
    content:
      "A ZATA - COMPLIANCE SOLUTIONS, LDA é uma empresa 100% moçambicana que desenvolve e implementa soluções abrangentes para certificação de empresas, máquinas, equipamentos e pessoas, em conformidade com as demandas do mercado.",
  },
  {
    id: "mission",
    title: "Missão",
    content:
      "Nossa missão é apoiar empresas a melhorar seus processos, otimizar recursos e aumentar sua competitividade por meio de soluções de consultoria personalizadas, visando o sucesso de nossos clientes, colaboradores e parceiros.",
  },
  {
    id: "vision",
    title: "Visão",
    content:
      "Ser uma empresa líder em consultoria, comprometida com a excelência em nossos serviços, o desenvolvimento de nossos colaboradores e o sucesso de nossos clientes, sempre mantendo nossos valores de ética, transparência e inovação.",
  },
  {
    id: "values",
    title: "Valores",
    content: [
      "Qualidade: fornecer serviços de qualidade que excedam as expectativas.",
      "Integridade: manter altos padrões éticos em todas as interações.",
      "Comprometimento: trabalhar em estreita colaboração com nossos clientes.",
      "Inovação: desenvolver soluções criativas que atendam às necessidades.",
    ],
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Normas ISO",
    description: "Atuamos na implementação de normas internacionais de gestão, preparando sua empresa para certificações.",
  },
  {
    icon: Users,
    title: "Formação especializada",
    description: "Oferecemos treinamentos corporativos e de operadores adaptados às necessidades da sua equipa.",
  },
  {
    icon: Phone,
    title: "Certificação confiável",
    description: "Garantimos processos rigorosos para certificação de máquinas, equipamentos e pessoas.",
  },
];

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("story");
  const selectedTab = tabItems.find((tab) => tab.id === activeTab) ?? tabItems[0];

  return (
    <section id="about-us" className="relative overflow-hidden bg-surface-glass py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(190,100%,40%,0.12),_transparent_55%)]" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2.25rem] overflow-hidden shadow-[0_40px_120px_-80px_rgba(15,79,124,0.25)]"
          >
            <img src={aboutImg} alt="Time de consultoria trabalhando" className="w-full h-[520px] object-cover object-center sm:h-[580px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            <div className="absolute left-6 bottom-8 rounded-[1.75rem] bg-slate-950/80 border border-white/10 px-6 py-4 backdrop-blur-sm text-primary-foreground shadow-lg">
              <p className="text-xs uppercase tracking-[0.35em] text-primary/80 mb-2">Desde 2017</p>
              <h3 className="text-2xl font-heading font-bold">Parceiros de confiança</h3>
              <p className="mt-1 text-sm text-primary-foreground/70">Soluções de gestão e conformidade que suportam crescimento sustentável.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-primary mb-6">
              Sobre nós
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary leading-tight mb-6">
              Desenvolvendo soluções que geram resultados.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
              Somos uma empresa com soluções profissionais integradas, dedicada a oferecer serviços de alta qualidade para atender às necessidades de empresas de diversos setores. Consolidamos nossa reputação como parceiros confiáveis, entregando resultados excepcionais em todas as áreas em que atuamos.
            </p>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              <nav className="mb-6 flex flex-wrap gap-3">
                {tabItems.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? "border-primary bg-primary text-primary-foreground shadow-[0_12px_30px_-18px_rgba(19,158,164,0.8)]"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/40 hover:bg-white"
                    }`}
                  >
                    {tab.title}
                  </button>
                ))}
              </nav>

              <div className="text-slate-600 text-sm leading-7">
                {selectedTab.id !== "values" ? (
                  <p>{selectedTab.content}</p>
                ) : (
                  <ul className="space-y-3 list-disc pl-5">
                    {Array.isArray(selectedTab.content) &&
                      selectedTab.content.map((value) => (
                        <li key={value} className="text-slate-600">
                          {value}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-14 grid gap-4 md:grid-cols-3"
        >
          {benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
                <benefit.icon size={20} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{benefit.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
