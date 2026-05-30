import InternalPage from "@/components/sections/InternalPage";

export default function PreciosPage() {
  return (
    <InternalPage
      eyebrow="Precios"
      title="Planes temporales para etapas distintas de sistema."
      copy="Sin precios definitivos todavia. La pagina queda lista para mostrar capacidades, comparacion y acceso."
      modules={["Starter", "Growth", "System", "Comparacion de capacidades", "FAQ pricing", "Acceso temprano"]}
      steps={["Diagnosticar etapa", "Elegir alcance", "Activar sistema", "Medir aprendizaje"]}
      mode="pricing"
    />
  );
}
