import SectionHeader from "@/components/ui/SectionHeader";
import type { CSSProperties } from "react";

type ProblemStyle = CSSProperties & {
  "--step-strength"?: string;
  "--bar"?: number;
};

const journeySteps = [
  {
    title: "Descubre el video",
    detail: "El alcance sube, pero la senal queda suelta si no se captura al instante.",
  },
  {
    title: "Se interesa",
    detail: "La intencion aparece en guardados, clics y comentarios que suelen quedar sin lectura.",
  },
  {
    title: "Busca confianza",
    detail: "Resenas, pruebas y contexto no llegan a tiempo; la seguridad empieza a caer.",
  },
  {
    title: "Escribe o pregunta",
    detail: "La conversacion se dispersa entre canales y el seguimiento pierde precision.",
  },
  {
    title: "Decide reservar",
    detail: "Sin una ruta clara, solo una fraccion de la demanda termina en reserva medible.",
  },
];

export default function ProblemSection() {
  return (
    <section className="section border-b hairline">
      <div className="lk-container">
        <SectionHeader
          eyebrow="Problem / signal loss"
          title="La atencion no es el problema. El problema es convertirla."
          copy="Los negocios reciben senales en muchos canales, pero pocas se conectan a conversaciones y reservas medibles."
        />

        <div className="problem-flow" aria-label="Flujo de perdida de leads">
          {journeySteps.map((step, index) => (
            <article
              key={step.title}
              className="problem-step"
              tabIndex={0}
              style={{ "--step-strength": `${100 - index * 14}%` } as ProblemStyle}
            >
              <div className="problem-step-top">
                <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">Signal friction</span>
              </div>
              <h3>{step.title}</h3>
              <div className="problem-visual" aria-hidden="true">
                <span className="problem-signal-line" />
                <span className="problem-bars">
                  {[0, 1, 2, 3].map((bar) => (
                    <i key={bar} style={{ "--bar": bar } as ProblemStyle} />
                  ))}
                </span>
                <span className="problem-dots">
                  {[0, 1, 2, 3, 4].map((dot) => (
                    <i key={dot} className={dot > 4 - index ? "is-faded" : ""} />
                  ))}
                </span>
              </div>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
