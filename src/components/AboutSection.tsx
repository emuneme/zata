import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, CheckCircle2, Target, Eye, Zap } from "lucide-react";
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
    title: "Certificações ISO",
    description: "Implementação rigorosa de normas internacionais de gestão e qualidade.",
  },
  {
    icon: Users,
    title: "Formação Corporativa",
    description: "Programas de treinamento especializados para desenvolver equipes.",
  },
  {
    icon: CheckCircle2,
    title: "Conformidade Garantida",
    description: "Auditorias e consultoria para assegurar conformidade operacional.",
  },
];

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("story");
  const selectedTab = tabItems.find((tab) => tab.id === activeTab) ?? tabItems[0];

  return (
    <section id="about-us" className="relative overflow-hidden bg-slate-50 py-20">
      <div className="container mx-auto px-6 relative z-10">
        {/* Main Grid */}
        <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-smooth">
              <img 
                src={aboutImg} 
                alt="Time de consultoria" 
                className="w-full h-[400px] object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              
              {/* Info Badge */}
              <div className="absolute left-6 bottom-6 bg-white rounded-lg px-4 py-3 shadow-md">
                <p className="text-xs text-slate-600 font-semibold uppercase tracking-wider">Desde</p>
                <p className="text-2xl font-bold text-navy">2017</p>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-navy leading-tight mb-6">
              Consultoria Corporativa de Excelência
            </h2>

            <p className="text-slate-700 text-lg leading-relaxed mb-8 font-body">
              Somos parceiros estratégicos em conformidade, certificação e consultoria integrada. Desde 2017, orientamos empresas na implementação de melhores práticas e normas internacionais.
            </p>

            {/* Tabs */}
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm mb-8">
              <nav className="mb-6 flex flex-wrap gap-2">
                {tabItems.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-smooth ${
                      activeTab === tab.id
                        ? "bg-primary text-white shadow-md"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {tab.title}
                  </button>
                ))}
              </nav>

              {/* Tab Content */}
              <motion.div
                key={`tab-${activeTab}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-slate-700"
              >
                {selectedTab.id !== "values" ? (
                  <p className="leading-7">{selectedTab.content}</p>
                ) : (
                  <ul className="space-y-3">
                    {Array.isArray(selectedTab.content) &&
                      selectedTab.content.map((value) => (
                        <li key={value} className="flex items-start gap-3">
                          <span className="text-primary font-bold mt-1">•</span>
                          <span>{value}</span>
                        </li>
                      ))}
                  </ul>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 md:grid-cols-3 border-t border-slate-200 pt-16"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              whileHover={{ y: -4 }}
              className="p-6 bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-smooth"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-bold text-navy mb-2">{benefit.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
