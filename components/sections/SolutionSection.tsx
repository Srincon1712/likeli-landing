"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import { useState } from "react";

const modules = [
  {
    label: "Captura señales",
    title: "Captura señales",
    copy: "Convierte tendencias, referencias, casos reales y comportamiento de audiencia en entradas organizadas para el Motor Likeli.",
  },
  {
    label: "Genera ideas",
    title: "Genera ideas",
    copy: "A partir del contexto del negocio, el sistema propone ideas adaptadas al tipo de experiencia, público, ubicación y etapa comercial.",
  },
  {
    label: "Prioriza oportunidades",
    title: "Prioriza oportunidades",
    copy: "De un conjunto inicial de ideas, Likeli selecciona las que tienen mayor posibilidad de funcionar según patrones observados.",
  },
  {
    label: "Construye guiones",
    title: "Construye guiones",
    copy: "Cada idea priorizada se convierte en guiones con hook, caption, CTA, formato, duración, estructura, score y predicción.",
  },
  {
    label: "Organiza calendario",
    title: "Organiza el calendario",
    copy: "Los guiones se distribuyen en un calendario con fechas recomendadas de publicación para darle orden operativo a la estrategia.",
  },
];

export default function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showNextCard = () => {
    setActiveIndex((current) => (current + 1) % modules.length);
  };

  return (
    <section id="motor-likeli" className="section border-b hairline">
      <div className="lk-container solution-layout">
        <SectionHeader
          eyebrow="Solution / Likeli intelligence"
          title="Likeli convierte datos, patrones y casos reales en recomendaciones de contenido."
          copy="Una capa de producto para transformar información dispersa en ideas, guiones, calendarios y decisiones más claras para negocios turísticos."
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
