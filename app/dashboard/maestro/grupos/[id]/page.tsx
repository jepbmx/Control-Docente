type Props = {
  params: Promise<{ id: string }>;
};

export default async function GrupoDetallePage({ params }: Props) {
  const { id } = await params;

  const alumnos = [
    { id: 1, nombre: "Carlos Alumno", asistencia: "Asistió", participaciones: 3 },
    { id: 2, nombre: "María López", asistencia: "Retardo", participaciones: 2 },
    { id: 3, nombre: "José Ramírez", asistencia: "Justificó", participaciones: 1 },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Grupo #{id}
        </h1>
        <p className="text-slate-500 mt-1">
          Vista para control de asistencia y participaciones
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full min-w-175">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-3 pr-4">Alumno</th>
              <th className="py-3 pr-4">Estado actual</th>
              <th className="py-3 pr-4">Participaciones</th>
              <th className="py-3 pr-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((alumno) => (
              <tr key={alumno.id} className="border-b border-slate-100">
                <td className="py-4 pr-4 font-medium text-slate-800">{alumno.nombre}</td>
                <td className="py-4 pr-4 text-slate-600">{alumno.asistencia}</td>
                <td className="py-4 pr-4 text-slate-600">{alumno.participaciones}</td>
                <td className="py-4 pr-4">
                  <div className="flex flex-wrap gap-2">
                    <button className="rounded-lg bg-orange-500 px-3 py-2 text-white text-sm font-medium">
                      Retardo
                    </button>
                    <button className="rounded-lg bg-purple-600 px-3 py-2 text-white text-sm font-medium">
                      Justificar
                    </button>
                    <button className="rounded-lg bg-emerald-600 px-3 py-2 text-white text-sm font-medium">
                      + Participación
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
