const principles = [
  {
    label: "01",
    title: "Claridad antes que decoración",
    copy: "Cada pantalla explica qué es el alojamiento, por qué importa y cómo avanzar sin fricción.",
  },
  {
    label: "02",
    title: "Sistema antes que piezas sueltas",
    copy: "Landing, perfil, WhatsApp y contenido funcionan como una misma arquitectura comercial.",
  },
  {
    label: "03",
    title: "Velocidad con criterio",
    copy: "Implementamos rápido, pero con una estructura visual sobria, legible y preparada para crecer.",
  },
  {
    label: "04",
    title: "Presencia premium",
    copy: "La marca se siente más sólida, más confiable y más fácil de reservar desde el primer contacto.",
  },
];

const plans = [
  {
    tag: "Setup",
    title: "Presencia digital completa",
    description: "Base inicial para alojamientos que necesitan ordenar su presencia y activar un flujo claro.",
    price: "Menos de 4 días",
    items: ["Landing page", "WhatsApp optimizado", "Perfil revisado", "Guía de dominio y hosting", "Scripts base"],
  },
  {
    tag: "Quincenal",
    title: "Sistema de contenido",
    description: "Acompañamiento para mantener la marca visible con dirección visual y cadencia constante.",
    price: "$300.000 COP",
    items: ["15 piezas", "Calendario", "Guía de tomas", "Edición profesional", "Organización en Notion"],
  },
  {
    tag: "Mensual",
    title: "Crecimiento continuo",
    description: "Mayor volumen, más aprendizaje visual y una presencia digital sostenida durante el mes.",
    price: "$550.000 COP",
    items: ["35 piezas", "Continuidad visual", "Ritmo de publicación", "Optimización de flujo", "Revisión mensual"],
  },
  {
    tag: "Custom",
    title: "Arquitectura a medida",
    description: "Para operaciones con necesidades específicas de contenido, estructura o posicionamiento.",
    price: "A medida",
    items: ["Alcance definido", "Sistema adaptable", "Prioridades por etapa", "Dirección estratégica", "WhatsApp directo"],
  },
];

const reviews = [
  {
    quote: "Muy bien, la verdad me ha parecido muy chévere su acompañamiento y que siempre están pendientes.",
    name: "El Refugio del Oso de Anteojos",
  },
  {
    quote: "La puntualidad y que están pendientes está muy bien.",
    name: "Guadalajara Glamping",
  },
];

const faqs = [
  {
    question: "¿Likeli trabaja solo con alojamientos?",
    answer:
      "Sí. El enfoque está pensado para glampings, cabañas, hoteles boutique, hospedajes rurales y propuestas similares en Colombia.",
  },
  {
    question: "¿En cuánto tiempo puede estar lista la base digital?",
    answer:
      "El setup inicial busca dejar una estructura sólida en menos de 4 días, siempre que los materiales estén listos para avanzar.",
  },
  {
    question: "¿Qué incluye la landing page?",
    answer:
      "Una página clara, alineada visualmente con la marca, conectada con el flujo de contacto y pensada para explicar rápido la propuesta.",
  },
  {
    question: "¿Necesito saber de hosting, dominio o contenido?",
    answer:
      "No. Parte del trabajo es simplificar el proceso y dejar una guía clara para que no tengas que improvisar.",
  },
];

const whatsappLink = "https://wa.link/7d8vtc";

export default function Benefits() {
  return (
    <>
      <section id="sistema" className="section border-b hairline">
        <div className="lk-container">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="section-head lg:sticky lg:top-28">
              <span className="eyebrow">Sistema / metodología</span>
              <h2 className="title">No hacemos contenido aislado. Diseñamos una operación digital.</h2>
              <p className="lead">
                Likeli ordena los puntos que normalmente viven desconectados: presentación, contacto, contenido y
                confianza. El resultado es una presencia más clara, más rápida de entender y más fácil de convertir.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {principles.map((principle) => (
                <article key={principle.label} className="panel panel-hover p-6">
                  <span className="mono text-xs text-accent">{principle.label}</span>
                  <h3 className="mt-5 text-2xl leading-tight">{principle.title}</h3>
                  <p className="copy mt-4">{principle.copy}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            <article className="panel-muted p-7 md:p-8">
              <span className="section-kicker">Problema</span>
              <h3 className="mt-5 text-3xl leading-tight">Un buen alojamiento puede perder reservas por verse improvisado.</h3>
              <p className="copy mt-5">
                Perfil incompleto, WhatsApp sin flujo, contenido sin dirección y una landing que no comunica el valor real
                crean fricción donde debería haber confianza.
              </p>
            </article>
            <article className="panel-muted p-7 md:p-8">
              <span className="section-kicker">Solución</span>
              <h3 className="mt-5 text-3xl leading-tight">Una presencia digital integrada, limpia y accionable.</h3>
              <p className="copy mt-5">
                Convertimos cada punto de contacto en parte de un mismo sistema: claro para el usuario, manejable para la
                operación y consistente para la marca.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="planes" className="section border-b hairline">
        <div className="lk-container">
          <div className="grid gap-6 md:grid-cols-[1fr_0.72fr] md:items-end">
            <div className="section-head">
              <span className="eyebrow">Planes / infraestructura</span>
              <h2 className="title">Elige el nivel de estructura que necesita tu operación.</h2>
            </div>
            <p className="copy md:pb-2">
              Todos los planes comparten la misma lógica: menos ruido visual, más claridad comercial y un sistema que se
              pueda mantener en el tiempo.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <article key={plan.tag} className="panel panel-hover flex min-h-[440px] flex-col p-6">
                <span className="section-kicker">{plan.tag}</span>
                <h3 className="mt-5 text-2xl leading-tight">{plan.title}</h3>
                <p className="copy mt-4">{plan.description}</p>
                <p className="mt-6 border-y hairline py-4 text-2xl font-semibold leading-tight text-lk-beige">{plan.price}</p>
                <ul className="mt-6 grid gap-3">
                  {plan.items.map((item) => (
                    <li key={item} className="grid grid-cols-[10px_1fr] gap-3 mono text-xs leading-6 text-muted">
                      <span className="mt-2 h-px w-2 bg-lk-red-bright" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-auto w-full">
                  Elegir plan
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="clientes" className="section-tight border-b hairline">
        <div className="lk-container">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div className="section-head">
              <span className="eyebrow">Clientes / señal real</span>
              <h2 className="title">Acompañamiento claro, puntual y presente.</h2>
            </div>

            <div className="grid gap-4">
              {reviews.map((review) => (
                <article key={review.name} className="panel-muted p-6 md:p-7">
                  <p className="text-xl leading-8 text-lk-beige">“{review.quote}”</p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4 mono text-xs uppercase tracking-[0.12em] text-faint">
                    <strong className="font-semibold text-lk-gray-light">{review.name}</strong>
                    <span>Cliente Likeli</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section-tight">
        <div className="lk-container grid gap-10 lg:grid-cols-[0.76fr_1.24fr]">
          <aside className="section-head h-fit lg:sticky lg:top-28">
            <span className="eyebrow">FAQ / precisión</span>
            <h2 className="title">Preguntas frecuentes</h2>
            <p className="lead">
              Lo esencial para entender cómo funciona Likeli, qué incluye el proceso y cómo se adapta al ritmo de un
              alojamiento real.
            </p>
          </aside>

          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group panel-muted p-5 md:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold leading-tight text-lk-beige">
                  {faq.question}
                  <span className="mono text-lg font-normal text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="copy mt-4 max-w-3xl">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
