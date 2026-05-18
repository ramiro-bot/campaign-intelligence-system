import Link from "next/link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/campaigns", label: "Campañas" },
  { href: "/campaigns/new", label: "Nueva campaña" },
  { href: "/reports/new", label: "Nuevo informe" }
];

export function Nav() {
  return (
    <nav className="mb-6 flex flex-wrap gap-2">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm hover:bg-slate-50">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
