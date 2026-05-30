import InteractivePanel from "./InteractivePanel";

const whatsappLink = "https://wa.link/7d8vtc";

export default function Hero() {
  return (
    <section id="inicio" className="hero-shell relative isolate overflow-hidden border-b hairline">
      <div className="hero-light hero-light-red" />
      <div className="hero-light hero-light-cool" />
      <div className="hero-grid" />

      <div className="lk-container grid min-h-[calc(100dvh-4rem)] items-center gap-12 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:py-24">
        <div className="relative z-10 max-w-2xl">
          <span className="eyebrow">SOCIAL DEMAND SYSTEM</span>

          <h1 className="display mt-7 max-w-3xl">Convertimos atención en reservas.</h1>

          <p className="lead mt-7 max-w-xl">
            Ayudamos a negocios de turismo y experiencias a transformar redes sociales en demanda medible.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-magnetic">
              Analizar mi negocio
            </a>
            <a href="#sistema" className="btn btn-secondary btn-magnetic">
              Ver cómo funciona
            </a>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 border-y hairline py-4">
            {[
              ["Social", "signal"],
              ["High", "intent"],
              ["Booked", "flow"],
            ].map(([value, label]) => (
              <div key={label} className="border-r hairline px-4 first:pl-0 last:border-r-0 last:pr-0">
                <strong className="block text-lg leading-none text-lk-beige">{value}</strong>
                <span className="mt-2 block mono text-[0.64rem] uppercase tracking-[0.14em] text-faint">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <InteractivePanel />
      </div>
    </section>
  );
}
