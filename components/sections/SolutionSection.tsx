"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import { useState } from "react";

const modules = [
  {
    label: "Signal capture",
    title: "Captura senales",
    copy: "Convierte contenido, clics y respuestas dispersas en una entrada comun de demanda.",
  },
  {
    label: "Intent engine",
    title: "Detecta intencion",
    copy: "Separa ruido de interes real y prioriza las senales que estan cerca de reservar.",
  },
  {
    label: "Conversation layer",
    title: "Organiza conversaciones",
    copy: "Agrupa preguntas, contexto y seguimiento para que nada importante se enfrie.",
  },
  {
    label: "Trust routing",
    title: "Activa confianza",
    copy: "Muestra pruebas, resenas y razones de decision cuando la intencion necesita seguridad.",
  },
  {
    label: "Booking loop",
    title: "Optimiza reservas",
    copy: "Aprende que canal, mensaje y contenido empujan demanda hasta una accion medible.",
  },
];

export default function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showNextCard = () => {
    setActiveIndex((current) => (current + 1) % modules.length);
  };

  return (
    <section id="sistema" className="section border-b hairline">
      <div className="lk-container solution-layout">
        <SectionHeader
          eyebrow="Solution / connected demand"
          title="Likeli conecta contenido, intencion y reservas."
          copy="Una capa de producto para entender que contenido mueve demanda, que canal convierte y que senales merecen atencion."
        />

        <div className="solution-deck-wrap">
          <div className="solution-deck-meta">
            <span className="mono">0{activeIndex + 1}/05</span>
            <div className="solution-progress">
              {modules.map((module, index) => (
                <button
                  key={module.title}
                  className={index === activeIndex ? "is-active" : ""}
                  type="button"
                  aria-label={`Ver ${module.title}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </div>
          <div
            className="solution-deck"
            role="button"
            tabIndex={0}
            onClick={showNextCard}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                showNextCard();
              }
            }}
            aria-label="Ver siguiente solucion"
          >
            <span className="solution-click-hint mono">Click to advance</span>
            <span className="solution-card-stack" aria-hidden="true">
              {[0, 1, 2].map((layer) => (
                <i key={layer} />
              ))}
            </span>
            {modules.map((module, index) => {
              const offset = (index - activeIndex + modules.length) % modules.length;
              return (
                <article key={module.title} className="solution-card" data-offset={offset} aria-hidden={offset !== 0}>
                  <div className="solution-card-head">
                    <span className="mono">{module.label}</span>
                    <span className="mono">state: live</span>
                  </div>
                  <div className="solution-graphic" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <h3>{module.title}</h3>
                  <p>{module.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
