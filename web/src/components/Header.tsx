"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/asistente", label: "Médico Virtual" },
  { href: "/como-funciona", label: "Cómo funciona" },
];

function rutaActiva(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-4 border-sun-gold bg-forest text-cream shadow-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-sun-gold"
        >
          <span className="h-8 w-1.5 bg-sun-gold" aria-hidden />
          <span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-sun-gold">
              Copia de revisión
            </span>
            <span className="block text-base font-semibold leading-tight text-cream">
              Farmacia Viva
            </span>
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1" aria-label="Principal">
          {links.map((link) => {
            const activa = rutaActiva(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={activa ? "page" : undefined}
                className={`border-b-2 pb-0.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-sun-gold ${
                  activa
                    ? "border-sun-gold font-semibold text-sun-gold"
                    : "border-transparent text-mint hover:border-mint hover:text-cream"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
