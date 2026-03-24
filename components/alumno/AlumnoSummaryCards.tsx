type AlumnoSummaryCardsProps = {
  asistencia: number;
  participaciones: number;
};

export default function AlumnoSummaryCards({
  asistencia,
  participaciones,
}: AlumnoSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
        <p className="text-sm text-slate-500">Porcentaje de asistencia</p>
        <h3 className="mt-2 text-3xl font-bold text-blue-600">{asistencia}%</h3>
        <p className="mt-2 text-sm text-slate-400">
          Mantén tu asistencia arriba del 80%
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
        <p className="text-sm text-slate-500">Puntaje de participaciones</p>
        <h3 className="mt-2 text-3xl font-bold text-emerald-600">
          {participaciones} pts
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Sigue participando para mejorar tu puntaje
        </p>
      </div>
    </div>
  );
}
