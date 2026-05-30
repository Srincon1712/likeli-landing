import MetricCard from "@/components/ui/MetricCard";
import SectionHeader from "@/components/ui/SectionHeader";

const metrics = [
  ["Intent queries", "qualified", "Consultas que ya muestran contexto, deseo o urgencia."],
  ["Conversation rate", "tracked", "Mensajes que avanzan hacia una decision y no solo interaccion."],
  ["Content to WhatsApp", "mapped", "Piezas que disparan conversaciones utiles en canales reales."],
  ["Trust lift", "visible", "Resenas y pruebas sociales que reducen dudas antes de reservar."],
  ["Decision time", "shorter", "Tiempo estimado entre primer contacto y solicitud concreta."],
  ["Best channel", "ranked", "Canales ordenados por senal, no solo por alcance."],
];

export default function MetricsSection() {
  return (
    <section className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Metrics"
          title="Metricas disenadas para negocios de experiencia."
          copy="Indicadores sobrios para entender demanda, confianza y conversion sin inflar numeros vacios."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {metrics.map(([label, value, detail]) => (
            <MetricCard key={label} label={label} value={value} detail={detail} />
          ))}
        </div>
      </div>
    </section>
  );
}
