import CursorReactiveCard from "@/components/ui/CursorReactiveCard";
import SectionHeader from "@/components/ui/SectionHeader";

const cases = [
  { id: "alojamientos", title: "Alojamientos boutique", detail: "Atmósfera, detalle, descanso, estética, confianza y experiencia completa." },
  { id: "glampings", title: "Glampings", detail: "Deseo visual, escapada, pareja, naturaleza, privacidad y momentos memorables." },
  { id: "cabanas", title: "Cabañas", detail: "Contenido cozy, familiar, rural o premium según el posicionamiento del alojamiento." },
  { id: "fincas", title: "Fincas turísticas", detail: "Espacios, actividades, naturaleza, grupos, descanso y planes de fin de semana." },
  { id: "tours", title: "Tours", detail: "Rutas, dudas, experiencia y reducción de fricción antes de reservar." },
  { id: "gastronomia", title: "Experiencias gastronómicas", detail: "Sabor, origen, ambiente, proceso, ritual y motivos para visitar." },
  { id: "aventura", title: "Aventura", detail: "Trekking, naturaleza, rutas, cuevas, montaña y experiencia real al aire libre." },
  { id: "bienestar", title: "Bienestar turístico", detail: "Descanso, desconexión, spa, calma, naturaleza y pausa emocional." },
];

export default function UseCases() {
  return (
    <section id="casos-de-uso" className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Use cases"
          title="Para negocios donde la experiencia se vende antes de vivirse."
          copy="Cada tipo de negocio turístico necesita contenido distinto. Likeli adapta la inteligencia, las ideas y los guiones al contexto real de cada experiencia."
        />

        <div className="use-case-grid mt-12">
          {cases.map((item, index) => (
            <CursorReactiveCard key={item.id} className="use-case-card p-5">
              <div className={`mini-signal mini-signal-${index % 4}`} />
              <span className="mono text-[0.62rem] uppercase tracking-[0.15em] text-faint">case / 0{index + 1}</span>
              <h3 className="mt-5 text-xl leading-tight">{item.title}</h3>
              <p className="copy mt-4 text-sm">{item.detail}</p>
            </CursorReactiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
