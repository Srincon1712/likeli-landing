import InternalPage from "@/components/sections/InternalPage";

export default function ProductoPage() {
  return (
    <InternalPage
      eyebrow="Producto"
      title="Likeli como capa de producto para demanda social."
      copy="Una interfaz conceptual para conectar contenido, resenas, conversaciones y reservas en un mismo sistema."
      modules={["Demand Signals", "Review Intelligence", "Content Performance", "Booking Intent", "Channel Attribution", "Conversion Timeline"]}
      steps={["Capturar senales", "Clasificar intencion", "Visualizar patrones", "Optimizar canales"]}
    />
  );
}
