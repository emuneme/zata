import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Search, Cog, Users, Monitor, ArrowRight, Check, AlertCircle, Loader } from "lucide-react";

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
  const [certificateCode, setCertificateCode] = useState("");
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [certificateData, setCertificateData] = useState(null);

  const handleVerifyCertificate = async () => {
    if (!certificateCode.trim()) return;
    setIsLoading(true);
    setVerificationStatus(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (certificateCode.length >= 8 && /^[A-Z0-9]+$/.test(certificateCode)) {
        setVerificationStatus("valid");
        setCertificateData({
          code: certificateCode,
          company: "Empresa Certificada XYZ",
          certification: "ISO 9001:2015",
          issueDate: "15/03/2024",
          expiryDate: "15/03/2027",
          status: "Ativo",
        });
      } else {
        setVerificationStatus("invalid");
        setCertificateData(null);
      }
    } catch (error) {
      setVerificationStatus("error");
      setCertificateData(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="servicos" className="py-28 bg-warm relative overflow-hidden">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-teal/30 shadow-card hover:shadow-elevated transition-all duration-500 overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal/0 to-teal/0 group-hover:from-teal/5 group-hover:to-teal/10 transition-all duration-700" />
              <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br from-teal/20 to-transparent opacity-0 group-hover:opacity-100 blur-3xl transition-all duration-700" />

              <div className="relative z-10">
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-glow`}
                  whileHover={{ scale: 1.12, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <service.icon className="text-primary-foreground" size={28} />
                </motion.div>

                <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-teal transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3 group-hover:text-foreground/70 transition-colors">
                  {service.desc}
                </p>

                <motion.div
                  className="flex items-center gap-2 text-teal text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300"
                  whileHover={{ x: 5 }}
                >
                  Saiba mais
                  <motion.div whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                    <ArrowRight size={16} />
                  </motion.div>
                </motion.div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-navy/5 to-teal/5 rounded-3xl border border-teal/20 p-10 lg:p-14 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-teal/10 to-transparent rounded-full blur-3xl -z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal/5 to-transparent rounded-full blur-3xl -z-0" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal to-teal-glow flex items-center justify-center mx-auto mb-6 shadow-glow"
                whileInView={{ scale: 1.1 }}
                transition={{ type: "spring" }}
              >
                <Award className="text-primary-foreground" size={32} />
              </motion.div>
              <h3 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-3">
                Verificar Autenticidade de Certificado
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto text-base">
                Valide a autenticidade dos seus certificados inserindo o código único.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={certificateCode}
                    onChange={(e) => setCertificateCode(e.target.value.toUpperCase())}
                    onKeyPress={(e) => e.key === "Enter" && handleVerifyCertificate()}
                    placeholder="Digite o código do certificado (ex: CS-2024-0001)"
                    className="w-full px-6 py-4 rounded-xl bg-white border-2 border-teal/20 focus:border-teal outline-none text-foreground placeholder:text-muted-foreground transition-all duration-300 focus:shadow-glow"
                  />
                </div>
                <motion.button
                  onClick={handleVerifyCertificate}
                  disabled={isLoading || !certificateCode.trim()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 gradient-teal text-primary-foreground font-semibold rounded-xl transition-all duration-300 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Loader size={20} />
                      </motion.div>
                      Verificando...
                    </>
                  ) : (
                    <>
                      <Check size={20} />
                      Verificar
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {verificationStatus && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`max-w-2xl mx-auto rounded-2xl p-8 border-2 ${
                  verificationStatus === "valid"
                    ? "bg-emerald-50/50 border-emerald-200"
                    : verificationStatus === "invalid"
                    ? "bg-red-50/50 border-red-200"
                    : "bg-orange-50/50 border-orange-200"
                }"}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileInView={{ scale: 1.2 }}
                    className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      verificationStatus === "valid"
                        ? "bg-emerald-100"
                        : verificationStatus === "invalid"
                        ? "bg-red-100"
                        : "bg-orange-100"
                    }"}
                  >
                    <div
                      className={`${
                        verificationStatus === "valid"
                          ? "text-emerald-600"
                          : verificationStatus === "invalid"
                          ? "text-red-600"
                          : "text-orange-600"
                      }"}
                    >
                      {verificationStatus === "valid" ? (
                        <Check size={24} />
                      ) : (
                        <AlertCircle size={24} />
                      )}
                    </div>
                  </motion.div>

                  <div className="flex-1">
                    <h4
                      className={`font-bold text-lg mb-2 ${
                        verificationStatus === "valid"
                          ? "text-emerald-900"
                          : verificationStatus === "invalid"
                          ? "text-red-900"
                          : "text-orange-900"
                      }"}
                    >
                      {verificationStatus === "valid"
                        ? "✓ Certificado Autêntico"
                        : verificationStatus === "invalid"
                        ? "✗ Certificado Inválido"
                        : "⚠ Erro na Verificação"}
                    </h4>

                    {certificateData && (
                      <div className="space-y-3 text-sm">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-600 font-semibold">Empresa</p>
                            <p className="text-foreground font-medium">{certificateData.company}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 font-semibold">Certificação</p>
                            <p className="text-foreground font-medium">{certificateData.certification}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 font-semibold">Data de Emissão</p>
                            <p className="text-foreground font-medium">{certificateData.issueDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 font-semibold">Data de Validade</p>
                            <p className="text-foreground font-medium">{certificateData.expiryDate}</p>
                          </div>
                        </div>
                        <div className="pt-3 border-t border-gray-200">
                          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 rounded-lg font-semibold text-xs">
                            Status: {certificateData.status}
                          </span>
                        </div>
                      </div>
                    )}
                    {!certificateData && verificationStatus === "invalid" && (
                      <p className="text-red-700">
                        O código inserido não corresponde a nenhum certificado válido.
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
