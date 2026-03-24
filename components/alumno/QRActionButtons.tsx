import Link from "next/link";

export default function QRActionButtons() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <Link
        href="/dashboard/alumno/asistencia/escanear"
        className="rounded-2xl bg-blue-600 px-5 py-4 text-white font-semibold text-center hover:bg-blue-700 transition shadow-sm"
      >
        Escanear código QR de asistencia
      </Link>

      <Link
        href="/dashboard/alumno/asistencia/generar"
        className="rounded-2xl bg-emerald-600 px-5 py-4 text-white font-semibold text-center hover:bg-emerald-700 transition shadow-sm"
      >
        Generar mi código QR
      </Link>
    </div>
  );
}
