type MaestroSummaryCardsProps = {
  totalGrupos: number;
};

export default function MaestroSummaryCards({
  totalGrupos,
}: MaestroSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
        <p className="text-sm text-slate-500">Total de grupos asignados</p>
        <h3 className="mt-2 text-3xl font-bold text-emerald-600">{totalGrupos}</h3>
        <p className="mt-2 text-sm text-slate-400">
          Grupos activos bajo tu responsabilidad
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
        <p className="text-sm text-slate-500">Acción recomendada</p>
        <h3 className="mt-2 text-xl font-bold text-slate-800">
          Registra asistencia y participaciones
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Gestiona tus grupos desde el panel principal
        </p>
      </div>
    </div>
  );
}
