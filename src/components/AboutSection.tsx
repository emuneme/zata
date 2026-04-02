import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Zap, Award, TrendingUp, Lightbulb } from "lucide-react";
import aboutImg from "@/assets/cert-maquinas.png";

const tabItems = [
  {
    id: "story",
    title: "Quem somos",
    content:
      "A ZATA - COMPLIANCE SOLUTIONS, LDA é uma empresa 100% moçambicana que desenvolve e implementa soluções abrangentes para certificação de empresas, máquinas, equipamentos e pessoas, em conformidade com as demandas do mercado.",
    icon: Award,
    color: "purple",
  },
  {
    id: "mission",
    title: "Missão",
    content:
      "Nossa missão é apoiar empresas a melhorar seus processos, otimizar recursos e aumentar sua competitividade por meio de soluções de consultoria personalizadas, visando o sucesso de nossos clientes, colaboradores e parceiros.",
    icon: TrendingUp,
    color: "coral",
  },
  {
    id: "vision",
    title: "Visão",
    content:
      "Ser uma empresa líder em consultoria, comprometida com a excelência em nossos serviços, o desenvolvimento de nossos colaboradores e o sucesso de nossos clientes, sempre mantendo nossos valores de ética, transparência e inovação.",
    icon: Lightbulb,
    color: "aqua",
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
    icon: Zap,
    color: "purple",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Certificações Rigorosas",
    description: "Implementação de normas ISO com excelência, garantindo conformidade internacional para sua empresa.",
    color: "purple",
  },
  {
    icon: Users,
    title: "Formação de Classe",
    description: "Treinamentos corporativos especializados que desenvolvem equipes de alto desempenho.",
    color: "coral",
  },
  {
    icon: Zap,
    title: "Consultoria Integrada",
    description: "Soluções customizadas e ágeis que transformam desafios em oportunidades de crescimento.",
    color: "aqua",
  },
];

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("story");
  const selectedTab = tabItems.find((tab) => tab.id === activeTab) ?? tabItems[0];

  return (
    <section id="about-us" className="relative overflow-hidden bg-premium-light py-32">
      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-40 left-1/4 w-96 h-96 rounded-organic border border-coral/10 opacity-40"
      />
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="pointer-events-none absolute -bottom-32 right-1/4 w-80 h-80 rounded-organic-2 bg-gradient-to-tl from-purple/8 to-aqua/8 blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Grid */}
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] items-center mb-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated hover-lift group">
              <img 
                src={aboutImg} 
                alt="Time de consultoria trabalhando" 
                className="w-full h-[500px] object-cover object-center" 
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              
              {/* Info Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute left-6 bottom-8 rounded-2xl bg-white/95 backdrop-blur-xl border border-white/50 px-6 py-5 shadow-elevated hover-glow-purple"
              >
                <p className="text-xs uppercase tracking-[0.35em] text-purple font-bold mb-1">Fundada em</p>
                <h3 className="text-2xl font-heading font-bold text-dark">2017</h3>
                <p className="mt-2 text-sm text-slate-600 leading-snug">Soluções de conformidade que transformam empresas.</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 rounded-full border border-purple/20 bg-gradient-to-r from-purple/10 to-coral/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.35em] text-purple mb-6"
            >
              💼 Sobre ZATA
            </motion.span>

            <motion.h2 
              layout
              className="font-heading text-5xl sm:text-6xl lg:text-6xl font-bold text-dark leading-tight mb-8"
            >
              Consultoria que <span className="text-gradient-premium">transforma</span> empresas
            </motion.h2>

            <motion.p 
              layout
              className="text-slate-700 text-lg leading-relaxed mb-10 font-body"
            >
              Somos parceiros estratégicos especializados em certificação, conformidade operacional e formação corporativa de excelência. Desde 2017, orientamos empresas de diversos setores na jornada rumo à excelência e conformidade internacional.
            </motion.p>

            {/* Tabs Navigation */}
            <motion.div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated mb-8 glass-premium">
              <nav className="mb-8 flex flex-wrap gap-2">
                {tabItems.map((tab) => {
                  const bgColor = tab.color === "coral" ? "bg-coral/10 border-coral/30 text-coral" :
                                  tab.color === "aqua" ? "bg-aqua/10 border-aqua/30 text-aqua" :
                                  "bg-purple/10 border-purple/30 text-purple";

                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`rounded-xl border px-5 py-3 text-sm font-bold transition-all duration-300 flex items-center gap-2 ${
                        activeTab === tab.id
                          ? `${bgColor} shadow-lg`
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <tab.icon size={16} />
                      {tab.title}
                    </motion.button>
                  );
                })}
              </nav>

              {/* Tab Content */}
              <motion.div
                key={`tab-${activeTab}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-slate-700 text-base leading-8"
              >
                {selectedTab.id !== "values" ? (
                  <p className="font-body">{selectedTab.content}</p>
                ) : (
                  <ul className="space-y-3">
                    {Array.isArray(selectedTab.content) &&
                      selectedTab.content.map((value, idx) => (
                        <motion.li 
                          key={value}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-3 text-slate-700"
                        >
                          <span className="text-purple font-bold mt-1">✦</span>
                          <span>{value}</span>
                        </motion.li>
                      ))}
                  </ul>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {benefits.map((benefit, idx) => {
            const bgColor = benefit.color === "coral" ? "bg-coral/8 border-coral/20 hover-glow-coral" :
                            benefit.color === "aqua" ? "bg-aqua/8 border-aqua/20 hover-glow-aqua" :
                            "bg-purple/8 border-purple/20 hover-glow-purple";
            const textColor = benefit.color === "coral" ? "text-coral" :
                              benefit.color === "aqua" ? "text-aqua" :
                              "text-purple";

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`rounded-2xl border ${bgColor} bg-white/60 backdrop-blur-sm p-8 shadow-card hover-lift`}
              >
                <motion.div whileHover={{ rotate: 12 }} className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${bgColor} ${textColor} mb-5`}>
                  <benefit.icon size={24} />
                </motion.div>
                <h3 className="text-lg font-bold text-dark mb-3">{benefit.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
