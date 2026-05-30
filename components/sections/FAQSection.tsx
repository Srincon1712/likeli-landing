import SectionHeader from "@/components/ui/SectionHeader";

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
  return (
    <section id="faq" className="section border-b hairline">
      <div className="lk-container grid gap-10 lg:grid-cols-[0.76fr_1.24fr]">
        <SectionHeader
          eyebrow="FAQ"
          title="Preguntas para una etapa temprana."
          copy="Respuestas temporales para ordenar expectativas mientras definimos el contenido final."
        />

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq} className="faq-item">
              <summary>
                <span>{faq}</span>
                <span className="faq-plus">+</span>
              </summary>
              <p className="copy mt-4">
                Respuesta temporal. La version final explicara alcance, integraciones, medicion y proceso con mayor
                precision.
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
