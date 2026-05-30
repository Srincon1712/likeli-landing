import SectionHeader from "@/components/ui/SectionHeader";

const signals = ["comentarios", "preguntas", "resenas", "mensajes", "guardados", "clics", "conversaciones", "reservas"];

export default function ContentIntelligence() {
  return (
    <section className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Content intelligence"
          title="No medimos likes. Medimos intencion."
          copy="La lectura importante esta en las capas donde una persona pasa de mirar a considerar, preguntar y reservar."
          align="center"
        />

        <div className="signal-matrix mt-12">
          {signals.map((signal, index) => (
            <div key={signal} className={`matrix-cell matrix-cell-${index % 3}`}>
              <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">signal</span>
              <strong>{signal}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
