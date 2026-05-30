import CursorReactiveCard from "@/components/ui/CursorReactiveCard";
import SectionHeader from "@/components/ui/SectionHeader";

const reviews = [
  ["Vi el reel y termine reservando.", "booking trigger"],
  ["El contenido me convencio antes de preguntar.", "high intent"],
  ["La resena resolvio la duda que tenia.", "objection removed"],
  ["Senti que ya conocia el lugar.", "trust signal"],
];

export default function ReviewSignals() {
  return (
    <section className="section border-b hairline">
      <div className="lk-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          eyebrow="Review intelligence"
          title="Las resenas tambien son datos."
          copy="Likeli trata comentarios y resenas como senales de confianza, intencion y conversion, no como testimonios decorativos."
        />

        <div className="review-intel-panel">
          <div className="review-stack">
            {reviews.map(([quote, tag], index) => (
              <CursorReactiveCard key={quote} className={`review-signal-row review-signal-row-${index} p-4`}>
                <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-accent">{tag}</span>
                <p className="mt-3 text-lg leading-7 text-lk-beige">&quot;{quote}&quot;</p>
              </CursorReactiveCard>
            ))}
          </div>
          <aside className="review-classifier">
            <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">Classifier</span>
            {["Trust signal", "Booking trigger", "Objection removed", "High intent", "Social proof"].map((item, index) => (
              <div key={item} className="classifier-row">
                <span>{item}</span>
                <strong>{index === 1 ? "hot" : "match"}</strong>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
