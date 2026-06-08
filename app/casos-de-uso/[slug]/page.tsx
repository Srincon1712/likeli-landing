import { notFound } from "next/navigation";
import InternalPage from "@/components/sections/InternalPage";

const useCasePages = {
  alojamientos: {
    title: "Alojamientos boutique",
    modules: ["Contenido aspiracional", "Consultas por disponibilidad", "Prueba social", "Reserva directa"],
  },
  glampings: {
    title: "Glampings",
    modules: ["Videos de experiencia", "Preguntas por fechas", "Confianza visual", "Conversion por temporada"],
  },
  tours: {
    title: "Tours",
    modules: ["Interes por itinerario", "Senales de grupo", "Objeciones logisticas", "Reserva asistida"],
  },
  "experiencias-gastronomicas": {
    title: "Experiencias gastronomicas",
    modules: ["Antojo visual", "Consulta por menu", "Resenas relevantes", "Mesa reservada"],
  },
  "restaurantes-destino": {
    title: "Restaurantes destino",
    modules: ["Motivo de viaje", "Confianza local", "Conversacion por ocasion", "Reserva medible"],
  },
  "fincas-turisticas": {
    title: "Fincas turisticas",
    modules: ["Capacidad y fechas", "Senales familiares", "Prueba de confianza", "Cierre por WhatsApp"],
  },
  aventura: {
    title: "Aventura",
    modules: ["Contenido de adrenalina", "Preguntas de seguridad", "Intencion por plan", "Reserva guiada"],
  },
  "bienestar-turistico": {
    title: "Bienestar turistico",
    modules: ["Deseo de pausa", "Confianza en el entorno", "Consulta por ritual", "Decision tranquila"],
  },
} satisfies Record<string, { title: string; modules: string[] }>;

type UseCasePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return Object.keys(useCasePages).map((slug) => ({ slug }));
}

export default async function UseCasePage({ params }: UseCasePageProps) {
  const { slug } = await params;
  const useCase = useCasePages[slug as keyof typeof useCasePages];

  if (!useCase) {
    notFound();
  }

  return (
    <InternalPage
      eyebrow="Caso de uso"
      title={useCase.title}
      copy="Pagina temporal para mostrar como Likeli traduce senales sociales, confianza e intencion en una ruta de conversion por categoria."
      modules={useCase.modules}
      steps={["Mapear senales", "Detectar friccion", "Activar confianza", "Medir reservas"]}
    />
  );
}
