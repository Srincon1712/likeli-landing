import SectionHeader from "@/components/ui/SectionHeader";

const reviews = [
  ["Vi el reel y termine reservando.", "booking trigger"],
  ["El contenido me convencio antes de preguntar.", "high intent"],
  ["La resena resolvio la duda que tenia.", "objection removed"],
  ["Senti que ya conocia el lugar.", "trust signal"],
  ["Lo vi en Instagram y escribi por WhatsApp.", "channel match"],
  ["La experiencia se veia demasiado bien para dejarla pasar.", "social proof"],
];

export default function ReviewSignals() {
  const leftColumn = reviews;
  const rightColumn = [...reviews].reverse();

  return (
    <section className="section border-b hairline">
      <div className="lk-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          eyebrow="Review intelligence"
          title="Las resenas tambien son datos."
          copy="Likeli trata comentarios y resenas como senales de confianza, intencion y conversion, no como testimonios decorativos."
        />

        <div className="review-intel-panel">
          <div className="review-marquee" aria-label="Resenas clasificadas como senales">
            <div className="review-marquee-column review-marquee-down">
              <div className="review-marquee-track">
                {[0, 1].map((setIndex) => (
                  <div key={setIndex} className="review-marquee-set" aria-hidden={setIndex === 1}>
                    {leftColumn.map(([quote, tag]) => (
                      <article key={`${quote}-${setIndex}`} className="review-signal-card">
                        <span className="mono">{tag}</span>
                        <p>&quot;{quote}&quot;</p>
                        <small className="mono">signal / matched</small>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="review-marquee-column review-marquee-up">
              <div className="review-marquee-track">
                {[0, 1].map((setIndex) => (
                  <div key={setIndex} className="review-marquee-set" aria-hidden={setIndex === 1}>
                    {rightColumn.map(([quote, tag]) => (
                      <article key={`${quote}-${setIndex}`} className="review-signal-card">
                        <span className="mono">{tag}</span>
                        <p>&quot;{quote}&quot;</p>
                        <small className="mono">signal / matched</small>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
