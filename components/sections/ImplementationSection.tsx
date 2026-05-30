import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  "Diagnostico inicial",
  "Configuracion de senales",
  "Revision de canales",
  "Activacion de contenido",
  "Medicion de conversaciones",
  "Optimizacion semanal",
];

export default function ImplementationSection() {
  return (
    <section className="section border-b hairline">
      <div className="lk-container grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <SectionHeader
          eyebrow="Implementation"
          title="No necesitas cambiar todo tu negocio para empezar."
          copy="Una ruta operacional clara, con suficiente estructura para aprender sin friccion."
        />

        <div className="implementation-list">
          {steps.map((step, index) => (
            <div key={step} className="implementation-step">
              <span className="mono text-[0.68rem] uppercase tracking-[0.15em] text-accent">0{index + 1}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
