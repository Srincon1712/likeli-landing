import InternalPage from "@/components/sections/InternalPage";

export default function CasosDeUsoPage() {
  return (
    <InternalPage
      eyebrow="Casos de uso"
      title="Negocios donde la experiencia necesita convertirse antes de vivirse."
      copy="Estructura visual para mostrar industrias, senales dominantes y flujos de decision por categoria."
      modules={["Alojamientos boutique", "Glampings", "Tours", "Experiencias gastronomicas", "Restaurantes destino", "Fincas turisticas", "Aventura", "Bienestar turistico"]}
      steps={["Elegir industria", "Mapear canal", "Detectar friccion", "Activar ruta"]}
    />
  );
}
