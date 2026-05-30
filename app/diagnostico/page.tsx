import InternalPage from "@/components/sections/InternalPage";

export default function DiagnosticoPage() {
  return (
    <InternalPage
      eyebrow="Diagnostico"
      title="Una lectura inicial de tu demanda social."
      copy="Pagina de conversion para entender canales, senales, resenas y puntos de fuga antes de construir."
      modules={["Presencia social", "Canales activos", "Resenas", "WhatsApp", "Contenido", "Friccion de reserva"]}
      steps={["Enviar contexto", "Revisar canales", "Mapear senales", "Recibir lectura"]}
      mode="contact"
    />
  );
}
