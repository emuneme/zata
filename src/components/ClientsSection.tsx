import { motion } from "framer-motion";
import clientLogoAcme from "@/assets/client-logo-acme.jpg";
import clientLogoNova from "@/assets/client-logo-nova.svg";
import clientLogoHorizon from "@/assets/client-logo-horizon.svg";
import clientLogoAtlas from "@/assets/client-logo-atlas.svg";
import clientLogoOrbis from "@/assets/client-logo-orbis.svg";

const clients = [
  { name: "Acme", logo: clientLogoAcme },
  { name: "Nova", logo: clientLogoNova },
  { name: "Horizon", logo: clientLogoHorizon },
  { name: "Atlas", logo: clientLogoAtlas },
  { name: "Orbis", logo: clientLogoOrbis },
];

const ClientsSection = () => {
  return (
    <section id="clientes" className="relative overflow-hidden py-24 bg-slate-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,_rgba(190,100%,40%,0.14),_transparent_58%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-flex items-center justify-center rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            Clientes
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary-foreground mt-6 mb-4">
            Confiança visível em cada colaboração
          </h2>
          <p className="mx-auto text-slate-700 max-w-2xl text-base sm:text-lg leading-relaxed">
            Uma seleção de clientes que mostram a competência, a estabilidade e a qualidade do trabalho que entregamos.
          </p>
        </motion.div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {clients.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <img src={client.logo} alt={`Logotipo do cliente ${client.name}`} className="max-h-14 w-full object-contain" />
                <span className="mt-4 text-sm font-semibold text-slate-700">{client.name}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-10 grid gap-4 sm:grid-cols-3"
        >
          {[
            { label: "Retenção", value: "95%", detail: "Parceiros que renovam o contrato e seguem em frente conosco." },
            { label: "Setores", value: "12", detail: "Atuação em segmentos corporativos, logísticos, industriais e de serviços." },
            { label: "Projetos", value: "+300", detail: "Entregas de alto valor para organizações em crescimento." },
          ].map((item) => (
            <div key={item.label} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">{item.label}</p>
              <p className="text-3xl font-heading font-bold text-primary-foreground mb-2">{item.value}</p>
              <p className="text-sm text-muted-foreground leading-6">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
