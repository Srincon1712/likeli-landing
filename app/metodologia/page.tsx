import InternalPage from "@/components/sections/InternalPage";

export default function MetodologiaPage() {
  return (
    <InternalPage
      eyebrow="Metodologia"
      title="Atencion no es intencion. Contenido no es sistema."
      copy="Una pagina mas editorial para explicar como Likeli piensa resenas, conversaciones y reservas como datos."
      modules={["Atencion", "Intencion", "Resenas", "Contenido", "Conversaciones", "Reservas"]}
      steps={["Separar ruido", "Leer senales", "Ordenar canales", "Repetir aprendizajes"]}
    />
  );
}
