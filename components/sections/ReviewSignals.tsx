import SectionHeader from "@/components/ui/SectionHeader";

const reviews = [
  ["Sentí que ya conocía el lugar antes de llegar.", "trust signal"],
  ["La reseña resolvió la duda que tenía.", "objection removed"],
  ["Vi el video y terminé escribiendo para reservar.", "booking trigger"],
  ["El lugar se veía más cómodo de lo que imaginaba.", "content insight"],
  ["Lo vi en Instagram y luego escribi por WhatsApp.", "channel match"],
  ["Me convenció porque se veía real, no como publicidad.", "emotional proof"],
];

export default function ReviewSignals() {
  const leftColumn = reviews;
  const rightColumn = [...reviews].reverse();

  return (
    <section id="portales" className="section border-b hairline">
      <div className="lk-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          eyebrow="Review intelligence"
          title="Las reseñas también son datos."
          copy="Likeli no trata las reseñas como decoración. Las usa como señales para entender qué genera confianza, qué objeciones se repiten, qué frases convierten mejor y qué emociones aparecen antes de una decisión."
        />

        <div className="review-intel-panel">
          <div className="review-marquee" aria-label="Reseñas clasificadas como señales">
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
