import Button from "@/components/ui/Button";
import CursorReactiveCard from "@/components/ui/CursorReactiveCard";
import SectionHeader from "@/components/ui/SectionHeader";

const plans = [
  ["Starter", "Desde --", "Base para ordenar presencia y primeras senales.", ["Diagnostico", "Mapa de canales", "Setup inicial"]],
  ["Growth", "Segun etapa", "Sistema continuo para contenido, senales y conversion.", ["Review signals", "Canales activos", "Medicion semanal"]],
  ["System", "Personalizado", "Arquitectura avanzada para operaciones con mas volumen.", ["Capa de datos", "Playbooks", "Reporting ejecutivo"]],
];

export default function PricingSection() {
  return (
    <section id="precios" className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Plans"
          title="Planes pensados por etapa de sistema."
          copy="Precios temporales mientras el producto evoluciona. La estructura visual ya queda preparada para escalar."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map(([name, price, copy, items], index) => (
            <CursorReactiveCard key={name as string} className={`pricing-card p-6 ${index === 1 ? "pricing-featured" : ""}`}>
              <span className="mono text-[0.66rem] uppercase tracking-[0.15em] text-accent">{name}</span>
              <strong className="mt-6 block text-4xl leading-none text-lk-beige">{price}</strong>
              <p className="copy mt-5">{copy}</p>
              <ul className="mt-7 grid gap-3">
                {(items as string[]).map((item) => (
                  <li key={item} className="flex items-center gap-3 mono text-xs uppercase tracking-[0.12em] text-muted">
                    <span className="h-px w-5 bg-lk-red-bright" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/diagnostico" variant={index === 1 ? "primary" : "secondary"} className="mt-8 w-full">
                Analizar etapa
              </Button>
            </CursorReactiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
