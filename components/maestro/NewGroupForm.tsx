"use client";

import { useState } from "react";
import ErrorAlert from "@/components/common/ErrorAlert";

export default function NewGroupForm() {
  const [nombre, setNombre] = useState("");
  const [materia, setMateria] = useState("");
  const [semestre, setSemestre] = useState("");
  const [horario, setHorario] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!nombre || !materia || !semestre || !horario) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    // Aquí luego conectaremos el POST real a tu API
    setSuccess("Grupo registrado correctamente (modo visual).");

    setNombre("");
    setMateria("");
    setSemestre("");
    setHorario("");
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
      <ErrorAlert message={error} />

      {success && (
        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          ✅ {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Nombre del grupo
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="Ej. Grupo A"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Materia
          </label>
          <input
            type="text"
            value={materia}
            onChange={(e) => setMateria(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="Ej. Programación Web"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Semestre
          </label>
          <input
            type="text"
            value={semestre}
            onChange={(e) => setSemestre(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="Ej. 5to"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Horario
          </label>
          <input
            type="text"
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            placeholder="Ej. Lun - Mié 10:00 AM"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700 transition"
          >
            Registrar grupo
          </button>
        </div>
      </form>
    </div>
  );
}
