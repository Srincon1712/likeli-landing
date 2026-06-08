import CursorReactiveCard from "@/components/ui/CursorReactiveCard";
import SectionHeader from "@/components/ui/SectionHeader";
import Link from "next/link";

const cases = [
  { title: "Alojamientos boutique", href: "/casos-de-uso/alojamientos" },
  { title: "Glampings", href: "/casos-de-uso/glampings" },
  { title: "Tours", href: "/casos-de-uso/tours" },
  { title: "Experiencias gastronomicas", href: "/casos-de-uso/experiencias-gastronomicas" },
  { title: "Restaurantes destino", href: "/casos-de-uso/restaurantes-destino" },
  { title: "Fincas turisticas", href: "/casos-de-uso/fincas-turisticas" },
  { title: "Aventura", href: "/casos-de-uso/aventura" },
  { title: "Bienestar turistico", href: "/casos-de-uso/bienestar-turistico" },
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
            <Link key={item.title} href={item.href} aria-label={`Ver caso de uso: ${item.title}`}>
              <CursorReactiveCard className="use-case-card p-5">
                <div className={`mini-signal mini-signal-${index % 4}`} />
                <span className="mono text-[0.62rem] uppercase tracking-[0.15em] text-faint">case / 0{index + 1}</span>
                <h3 className="mt-5 text-xl leading-tight">{item.title}</h3>
              </CursorReactiveCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
