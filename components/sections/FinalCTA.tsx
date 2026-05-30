import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="section-tight">
      <div className="lk-container">
        <div className="final-cta">
          <div className="hero-light hero-light-red" />
          <span className="eyebrow">Next signal</span>
          <h2 className="mt-7 max-w-4xl text-5xl font-bold leading-[0.95] md:text-7xl">
            Convierte atencion en reservas reales.
          </h2>
          <p className="lead mt-6 max-w-2xl">
            Una primera lectura de tus canales puede mostrar donde ya existe demanda y donde se esta perdiendo.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/diagnostico">Analizar mi negocio</Button>
            <Button href="/demo" variant="secondary">
              Ver demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
