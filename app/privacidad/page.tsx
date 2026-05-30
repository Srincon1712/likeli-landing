import InternalPage from "@/components/sections/InternalPage";

export default function PrivacidadPage() {
  return (
    <InternalPage
      eyebrow="Privacidad"
      title="Politica de privacidad temporal."
      copy="Documento inicial para mantener consistencia legal mientras se prepara la version final."
      modules={["Datos recopilados", "Uso de informacion", "Servicios externos", "Conservacion", "Derechos", "Contacto legal"]}
      mode="legal"
    />
  );
}
