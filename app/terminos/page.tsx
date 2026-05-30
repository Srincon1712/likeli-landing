import InternalPage from "@/components/sections/InternalPage";

export default function TerminosPage() {
  return (
    <InternalPage
      eyebrow="Terminos"
      title="Terminos de uso temporales."
      copy="Base legal inicial para una etapa temprana de producto y validacion comercial."
      modules={["Uso del sitio", "Servicios", "Limitaciones", "Propiedad intelectual", "Responsabilidades", "Cambios"]}
      mode="legal"
    />
  );
}
