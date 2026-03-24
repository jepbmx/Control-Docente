import Sidebar from "@/components/common/Sidebar";
import Topbar from "@/components/common/Topbar";
import LogoutButton from "@/components/common/LogoutButton";
import AlumnoSummaryCards from "@/components/alumno/AlumnoSummaryCards";
import AttendanceCalendar from "@/components/alumno/AttendanceCalendar";
import QRActionButtons from "@/components/alumno/QRActionButtons";
import Link from "next/link";

export default function AlumnoDashboardPage() {
  const alumnoTieneGrupos = true; // luego esto vendrá de BD

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <Sidebar role="alumno" />

      <main className="flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <Topbar
            title="Dashboard del Alumno"
            subtitle="Consulta tu asistencia, participaciones y acceso a tus grupos."
          />
          <div className="self-start md:self-auto">
            <LogoutButton />
          </div>
        </div>

        <QRActionButtons />

        <AlumnoSummaryCards asistencia={87} participaciones={14} />

        <div className="mb-6">
          <AttendanceCalendar />
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Mis grupos</h3>
          <p className="text-sm text-slate-500 mb-4">
            Administra tus grupos inscritos y accede a nuevos registros.
          </p>

          {alumnoTieneGrupos ? (
            <div className="space-y-4">
              <div className="rounded-xl bg-slate-100 p-4">
                <p className="font-semibold text-slate-800">Programación Web - Grupo A</p>
                <p className="text-sm text-slate-500">Maestro: Juan Pérez</p>
              </div>

              <div className="rounded-xl bg-slate-100 p-4">
                <p className="font-semibold text-slate-800">Bases de Datos - Grupo B</p>
                <p className="text-sm text-slate-500">Maestra: Laura García</p>
              </div>

              <Link
                href="/dashboard/alumno/grupos"
                className="inline-block rounded-xl bg-blue-600 px-4 py-3 text-white font-semibold hover:bg-blue-700 transition"
              >
                Registrarme a un nuevo grupo
              </Link>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center">
              <p className="text-slate-600 mb-4">
                Aún no estás registrado en ningún grupo.
              </p>
              <Link
                href="/dashboard/alumno/grupos"
                className="inline-block rounded-xl bg-blue-600 px-4 py-3 text-white font-semibold hover:bg-blue-700 transition"
              >
                Registrarme a un grupo
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
