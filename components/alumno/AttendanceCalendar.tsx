type AttendanceStatus = "asistio" | "falto" | "justifico" | "retardo" | "sin_registro";

type AttendanceDay = {
  day: number;
  status: AttendanceStatus;
};

const sampleDays: AttendanceDay[] = [
  { day: 1, status: "asistio" },
  { day: 2, status: "asistio" },
  { day: 3, status: "retardo" },
  { day: 4, status: "falto" },
  { day: 5, status: "justifico" },
  { day: 6, status: "asistio" },
  { day: 7, status: "sin_registro" },
  { day: 8, status: "asistio" },
  { day: 9, status: "retardo" },
  { day: 10, status: "asistio" },
  { day: 11, status: "falto" },
  { day: 12, status: "asistio" },
  { day: 13, status: "justifico" },
  { day: 14, status: "asistio" },
];

function getStatusColor(status: AttendanceStatus) {
  switch (status) {
    case "asistio":
      return "bg-green-500 text-white";
    case "falto":
      return "bg-red-500 text-white";
    case "justifico":
      return "bg-purple-500 text-white";
    case "retardo":
      return "bg-orange-500 text-white";
    default:
      return "bg-slate-200 text-slate-700";
  }
}

export default function AttendanceCalendar() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800">Calendario de asistencia</h3>
        <p className="text-sm text-slate-500">
          Vista rápida del estado de tus asistencias
        </p>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-3 mb-6">
        {sampleDays.map((item) => (
          <div
            key={item.day}
            className={`h-12 rounded-xl flex items-center justify-center font-semibold text-sm ${getStatusColor(
              item.status
            )}`}
          >
            {item.day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-green-500"></span>
          <span>Asistió</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-red-500"></span>
          <span>Faltó</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-purple-500"></span>
          <span>Justificó</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-orange-500"></span>
          <span>Retardo</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-slate-300"></span>
          <span>Sin registro</span>
        </div>
      </div>
    </div>
  );
}
