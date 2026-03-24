import Link from "next/link";

const gruposMock = [
  {
    id: 1,
    nombre: "Programación Web",
    materia: "Desarrollo Frontend",
    alumnos: 28,
    horario: "Lun - Mié 10:00 AM",
  },
  {
    id: 2,
    nombre: "Bases de Datos",
    materia: "SQL y Modelado",
    alumnos: 24,
    horario: "Mar - Jue 12:00 PM",
  },
  {
    id: 3,
    nombre: "Ingeniería de Software",
    materia: "Proyecto Integrador",
    alumnos: 31,
    horario: "Vie 08:00 AM",
  },
];

export default function GroupList() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800">Grupos asignados</h3>
        <p className="text-sm text-slate-500">
          Selecciona un grupo para administrarlo
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {gruposMock.map((grupo) => (
          <Link
            key={grupo.id}
            href={`/dashboard/maestro/grupos/${grupo.id}`}
            className="block rounded-2xl border border-slate-200 p-4 hover:border-blue-400 hover:shadow-md transition"
          >
            <h4 className="text-lg font-bold text-slate-800">{grupo.nombre}</h4>
            <p className="text-sm text-slate-500 mt-1">{grupo.materia}</p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-100 p-3">
                <p className="text-slate-500">Alumnos</p>
                <p className="font-semibold text-slate-800">{grupo.alumnos}</p>
              </div>
              <div className="rounded-xl bg-slate-100 p-3">
                <p className="text-slate-500">Horario</p>
                <p className="font-semibold text-slate-800">{grupo.horario}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
