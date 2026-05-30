import CursorReactiveCard from "@/components/ui/CursorReactiveCard";
import SectionHeader from "@/components/ui/SectionHeader";

const agency = ["Publica contenido", "Reporta likes", "Mide alcance", "Entrega piezas"];
const likeli = ["Detecta senales", "Mide intencion", "Conecta canales", "Optimiza reservas"];

export default function ComparisonSection() {
  return (
    <section className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Positioning"
          title="No es gestion de redes. Es infraestructura de demanda."
          copy="Una comparacion simple para separar actividad visible de aprendizaje comercial."
          align="center"
        />

        <div className="comparison-grid mt-12">
          <div className="comparison-column comparison-muted">
            <span className="mono text-[0.68rem] uppercase tracking-[0.15em] text-faint">Agencia tradicional</span>
            {agency.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <CursorReactiveCard className="comparison-column comparison-live">
            <span className="mono text-[0.68rem] uppercase tracking-[0.15em] text-accent">Likeli</span>
            {likeli.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </CursorReactiveCard>
        </div>
      </div>
    </section>
  );
}
