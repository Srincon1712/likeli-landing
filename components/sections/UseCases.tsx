import CursorReactiveCard from "@/components/ui/CursorReactiveCard";
import SectionHeader from "@/components/ui/SectionHeader";

const cases = [
  "Alojamientos boutique",
  "Glampings",
  "Tours",
  "Experiencias gastronomicas",
  "Restaurantes destino",
  "Fincas turisticas",
  "Aventura",
  "Bienestar turistico",
];

export default function UseCases() {
  return (
    <section id="casos" className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Use cases"
          title="Para negocios donde la experiencia se vende antes de vivirse."
          copy="Cada industria genera senales distintas. El sistema traduce esas diferencias en rutas de conversion."
        />

        <div className="use-case-grid mt-12">
          {cases.map((item, index) => (
            <CursorReactiveCard key={item} className="use-case-card p-5">
              <div className={`mini-signal mini-signal-${index % 4}`} />
              <span className="mono text-[0.62rem] uppercase tracking-[0.15em] text-faint">case / 0{index + 1}</span>
              <h3 className="mt-5 text-xl leading-tight">{item}</h3>
            </CursorReactiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
