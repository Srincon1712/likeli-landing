import Link from "next/link";
import Logo from "./Logo";

const navItems = [
  { label: "Producto", href: "/producto" },
  { label: "Sistema", href: "/sistema" },
  { label: "Casos de uso", href: "/casos-de-uso" },
  { label: "Precios", href: "/precios" },
  { label: "Metodologia", href: "/metodologia" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b hairline bg-lk-black/78 backdrop-blur-xl">
      <div className="lk-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Ir al inicio">
          <span className="grid h-9 w-[104px] shrink-0 place-items-center border hairline bg-white/[0.03] px-3 sm:w-[122px]">
            <Logo variant="navbar" size="sm" priority />
          </span>
          <span className="hidden max-w-[260px] truncate mono text-[0.68rem] uppercase tracking-[0.14em] text-faint lg:block">
            Social demand system
          </span>
        </Link>

        <nav className="hidden items-center gap-1 mono text-xs text-muted lg:flex" aria-label="Navegacion principal">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 hover:bg-white/[0.045] hover:text-lk-beige">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/demo" className="hidden mono text-xs uppercase tracking-[0.12em] text-muted hover:text-lk-beige sm:block">
            Ver demo
          </Link>
          <Link href="/diagnostico" className="btn btn-secondary min-h-10 px-3">
            Analizar
          </Link>
        </div>
      </div>
    </header>
  );
}
