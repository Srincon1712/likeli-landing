import InternalPage from "@/components/sections/InternalPage";

export default function SistemaPage() {
  return (
    <InternalPage
      eyebrow="Social Demand System"
      title="Infraestructura para convertir atencion en demanda medible."
      copy="La pagina mas tecnica de Likeli: senales, procesamiento, atribucion y capas de conversion."
      modules={["Entrada de senales", "Procesamiento de intencion", "Review Intelligence", "Channel Attribution", "Booking Conversion Layer", "Reporting"]}
      steps={["Social input", "Intent engine", "Review layer", "Channel graph", "Conversion output", "Learning loop"]}
      mode="system"
    />
  );
}
