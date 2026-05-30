import InternalPage from "@/components/sections/InternalPage";

export default function DemoPage() {
  return (
    <InternalPage
      eyebrow="Demo"
      title="Una demo conceptual del sistema Likeli."
      copy="Preview visual del producto: modulos, senales, flujo de resenas y capas de atribucion sin datos reales."
      modules={["Demand panel", "Review cluster", "Signal matrix", "Channel routing", "Intent score", "Timeline"]}
      steps={["Abrir preview", "Explorar modulos", "Revisar flujo", "Solicitar acceso"]}
    />
  );
}
