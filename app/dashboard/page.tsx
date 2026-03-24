import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-3">
          Panel Principal
        </h1>
        <p className="text-slate-500 mb-8">
          Selecciona el tipo de dashboard que deseas visualizar
        </p>

        <div className="flex flex-col gap-4">
          <Link
            href="/dashboard/alumno"
            className="w-full rounded-xl bg-blue-600 px-4 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            Dashboard Alumno
          </Link>

          <Link
            href="/dashboard/maestro"
            className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-white font-semibold hover:bg-emerald-700 transition"
          >
            Dashboard Maestro
          </Link>
        </div>
      </div>
    </div>
  );
}
