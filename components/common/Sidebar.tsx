"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  role: "alumno" | "maestro";
};

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();

  const alumnoLinks = [
    { label: "Inicio", href: "/dashboard/alumno" },
    { label: "Perfil", href: "/dashboard/alumno/perfil" },
  ];

  const maestroLinks = [
    { label: "Inicio", href: "/dashboard/maestro" },
    { label: "Nuevo Grupo", href: "/dashboard/maestro/grupos/nuevo" },
  ];

  const links = role === "alumno" ? alumnoLinks : maestroLinks;

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-white md:min-h-screen p-4 md:p-6 shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Control Docente</h2>
        <p className="text-sm text-slate-300 mt-1 capitalize">
          Panel {role}
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-xl px-4 py-3 font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
