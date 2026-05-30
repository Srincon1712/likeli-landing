import InternalPage from "@/components/sections/InternalPage";

export default function SobreLikeliPage() {
  return (
    <InternalPage
      eyebrow="Sobre Likeli"
      title="Estamos construyendo una capa de demanda para experiencias."
      copy="Vision inicial de una compania que quiere hacer medible la forma en que la atencion se transforma en reserva."
      modules={["Creencia", "Origen", "Producto", "Sistema", "Vision futura", "Compania"]}
      steps={["Entender el mercado", "Construir producto", "Aprender con clientes", "Escalar tecnologia"]}
    />
  );
}
