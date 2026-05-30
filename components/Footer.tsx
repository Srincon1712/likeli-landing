import Logo from "./Logo";

const groups = [
  {
    title: "Producto",
    links: [
      { label: "Sistema", href: "/sistema" },
      { label: "Demo", href: "/demo" },
      { label: "Inteligencia de resenas", href: "/producto" },
      { label: "Senales de demanda", href: "/sistema" },
    ],
  },
  {
    title: "Casos de uso",
    links: [
      { label: "Alojamientos", href: "/casos-de-uso" },
      { label: "Glampings", href: "/casos-de-uso" },
      { label: "Tours", href: "/casos-de-uso" },
      { label: "Experiencias", href: "/casos-de-uso" },
      { label: "Restaurantes destino", href: "/casos-de-uso" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Metodologia", href: "/metodologia" },
      { label: "Guias", href: "/metodologia" },
      { label: "Blog", href: "/metodologia" },
      { label: "Diagnostico", href: "/diagnostico" },
    ],
  },
  {
    title: "Compania",
    links: [
      { label: "Sobre Likeli", href: "/sobre-likeli" },
      { label: "Contacto", href: "/contacto" },
      { label: "Privacidad", href: "/privacidad" },
      { label: "Terminos", href: "/terminos" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t hairline py-12">
      <div className="lk-container grid gap-10 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <span className="grid h-9 w-[104px] place-items-center border hairline bg-white/[0.03] px-3">
            <Logo variant="navbar" size="sm" />
          </span>
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
            Infraestructura de demanda social para negocios donde la experiencia se vende antes de vivirse.
          </p>
          <span className="mt-8 block mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
            LIKELI / SYSTEM BUILD 0.1
          </span>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mono text-[0.68rem] uppercase tracking-[0.16em] text-lk-gray-light">{group.title}</h3>
              <ul className="mt-5 grid gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted hover:text-lk-beige">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
