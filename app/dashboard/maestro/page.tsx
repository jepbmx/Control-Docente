import Sidebar from "@/components/common/Sidebar";
import Topbar from "@/components/common/Topbar";
import LogoutButton from "@/components/common/LogoutButton";
import MaestroSummaryCards from "@/components/maestro/MaestroSummaryCards";
import GroupList from "@/components/maestro/GroupList";
import Link from "next/link";

export default function MaestroDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <Sidebar role="maestro" />

      <main className="flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <Topbar
            title="Dashboard del Maestro"
            subtitle="Gestiona tus grupos, asistencia y participaciones."
          />
          <div className="self-start md:self-auto">
            <LogoutButton />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Link
            href="/dashboard/maestro/asistencia/escanear"
            className="rounded-2xl bg-blue-600 px-5 py-4 text-white font-semibold text-center hover:bg-blue-700 transition shadow-sm"
          >
            Escanear código QR de asistencia
          </Link>

          <Link
            href="/dashboard/maestro/asistencia/generar"
            className="rounded-2xl bg-emerald-600 px-5 py-4 text-white font-semibold text-center hover:bg-emerald-700 transition shadow-sm"
          >
            Generar código QR de sesión
          </Link>
        </div>

        <MaestroSummaryCards totalGrupos={3} />

        <div className="mb-6">
          <GroupList />
        </div>

        <Link
          href="/dashboard/maestro/grupos/nuevo"
          className="inline-block rounded-xl bg-slate-900 px-4 py-3 text-white font-semibold hover:bg-slate-800 transition"
        >
          Registrar nuevo grupo
        </Link>
      </main>
    </div>
  );
}
