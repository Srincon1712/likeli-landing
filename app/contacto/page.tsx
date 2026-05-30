import InternalPage from "@/components/sections/InternalPage";

export default function ContactoPage() {
  return (
    <InternalPage
      eyebrow="Contacto"
      title="Hablemos de senales, canales y reservas."
      copy="Canales de contacto temporales para leads, demos y conversaciones sobre el sistema."
      modules={["WhatsApp", "Email", "Demo", "Diagnostico", "Partnerships", "Soporte temprano"]}
      steps={["Elegir canal", "Compartir contexto", "Agendar lectura"]}
      mode="contact"
    />
  );
}
