"use client";

import { useState } from "react";

const faqs = [
  "Likeli es una agencia de marketing?",
  "Necesito tener muchas redes sociales?",
  "Funciona si apenas estoy empezando?",
  "Sirve para negocios fuera de alojamientos?",
  "Como se mide una reserva?",
  "Cuanto tarda en verse informacion util?",
  "Se conecta con WhatsApp?",
  "Que pasa cuando el SaaS este disponible?",
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section border-b hairline">
      <div className="lk-container grid items-start gap-10 lg:grid-cols-[0.76fr_1.24fr]">
        <div className="faq-head">
          <span className="faq-kicker mono">FAQ</span>
          <h2 className="title">Preguntas para una etapa temprana.</h2>
          <p className="lead">Respuestas temporales para ordenar expectativas mientras definimos el contenido final.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <button
                key={faq}
                type="button"
                className={`faq-item ${isOpen ? "is-open" : ""}`}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="faq-question">
                  <span>{faq}</span>
                  <span className="faq-plus" aria-hidden="true">
                    +
                  </span>
                </span>
                <span id={answerId} className="faq-answer">
                  <span className="copy">
                    Respuesta temporal. La version final explicara alcance, integraciones, medicion y proceso con mayor
                    precision.
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
