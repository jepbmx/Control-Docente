"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/common/Sidebar";
import Topbar from "@/components/common/Topbar";
import ErrorAlert from "@/components/common/ErrorAlert";

type GrupoDisponible = {
  id_grupo: number;
  nombre: string;
  clave_grupo: string;
  materia: string;
  maestro: string;
  cupo?: number;
};

type GrupoInscrito = {
  id_grupo: number;
  nombre: string;
  clave_grupo: string;
  materia: string;
  maestro: string;
  estado: "Activo" | "Pendiente";
};

export default function AlumnoGruposPage() {
  const [grupoSeleccionado, setGrupoSeleccionado] = useState("");
  const [codigoAcceso, setCodigoAcceso] = useState("");
  const [loading, setLoading] = useState(false);
  const [mensajeError, setMensajeError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  // 🔹 DATOS MOCK TEMPORALES (después se conectan a BD)
  const gruposDisponibles: GrupoDisponible[] = [
    {
      id_grupo: 1,
      nombre: "Grupo A",
      clave_grupo: "GPO-A-2026",
      materia: "Programación Web",
      maestro: "Juan Pérez",
      cupo: 35,
    },
    {
      id_grupo: 2,
      nombre: "Grupo B",
      clave_grupo: "GPO-B-2026",
      materia: "Base de Datos",
      maestro: "Laura Gómez",
      cupo: 30,
    },
    {
      id_grupo: 3,
      nombre: "Grupo C",
      clave_grupo: "GPO-C-2026",
      materia: "Redes",
      maestro: "Carlos Sánchez",
      cupo: 28,
    },
  ];

  const gruposInscritos: GrupoInscrito[] = [
    {
      id_grupo: 1,
      nombre: "Grupo A",
      clave_grupo: "GPO-A-2026",
      materia: "Programación Web",
      maestro: "Juan Pérez",
      estado: "Activo",
    },
  ];

  const handleRegistrarGrupo = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensajeError("");
    setMensajeExito("");

    if (!grupoSeleccionado) {
      setMensajeError("Debes seleccionar un grupo para registrarte.");
      return;
    }

    setLoading(true);

    try {
      // 🚨 AQUÍ DESPUÉS CONECTAMOS TU API REAL
      // Ejemplo:
      // const response = await fetch("/api/alumno/grupos/registrar", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     id_grupo: Number(grupoSeleccionado),
      //     codigo_acceso: codigoAcceso,
      //   }),
      // });

      // const data = await response.json();
      // if (!response.ok) {
      //   setMensajeError(data.error || "No se pudo registrar al grupo.");
      //   return;
      // }

      // Simulación temporal
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setMensajeExito("Te has registrado correctamente al grupo.");
      setGrupoSeleccionado("");
      setCodigoAcceso("");
    } catch (error) {
      console.error(error);
      setMensajeError("Ocurrió un error inesperado al registrarte al grupo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar role="alumno" />

      <main className="flex-1 p-4 md:p-6">
        <Topbar
          title="Registro a Grupos"
          subtitle="Inscríbete a grupos ya creados por tus maestros"
        />

        {/* Mensajes */}
        <div className="mt-6 space-y-3">
          {mensajeError && <ErrorAlert message={mensajeError} />}

          {mensajeExito && (
            <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {mensajeExito}
            </div>
          )}
        </div>

        {/* FORMULARIO DE REGISTRO */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-800">
              Registrarme a un nuevo grupo
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Selecciona un grupo disponible y, si aplica, ingresa su código de acceso.
            </p>
          </div>

          <form onSubmit={handleRegistrarGrupo} className="space-y-5">
            {/* Select de grupos */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Grupo disponible
              </label>
              <select
                value={grupoSeleccionado}
                onChange={(e) => setGrupoSeleccionado(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Selecciona un grupo</option>
                {gruposDisponibles.map((grupo) => (
                  <option key={grupo.id_grupo} value={grupo.id_grupo}>
                    {grupo.nombre} | {grupo.materia} | {grupo.clave_grupo} | Maestro:{" "}
                    {grupo.maestro}
                  </option>
                ))}
              </select>
            </div>

            {/* Código opcional */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Código de acceso (opcional)
              </label>
              <input
                type="text"
                value={codigoAcceso}
                onChange={(e) => setCodigoAcceso(e.target.value)}
                placeholder="Ej. GPO-A-2026"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <p className="mt-1 text-xs text-slate-500">
                Algunos grupos pueden requerir una clave o código proporcionado por el maestro.
              </p>
            </div>

            {/* Botón */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Registrando..." : "Registrarme al grupo"}
              </button>

              <Link
                href="/dashboard/alumno"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-slate-700 font-medium hover:bg-slate-50 transition text-center"
              >
                Volver al Dashboard
              </Link>
            </div>
          </form>
        </section>

        {/* LISTADO DE GRUPOS DISPONIBLES */}
        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-800">Grupos disponibles</h2>
            <p className="text-sm text-slate-500">
              Estos son los grupos actualmente creados en el sistema.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {gruposDisponibles.map((grupo) => (
              <div
                key={grupo.id_grupo}
                className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200"
              >
                <h3 className="text-lg font-bold text-slate-800">{grupo.nombre}</h3>
                <p className="text-sm text-slate-500 mt-1">{grupo.materia}</p>

                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold">Clave:</span> {grupo.clave_grupo}
                  </p>
                  <p>
                    <span className="font-semibold">Maestro:</span> {grupo.maestro}
                  </p>
                  <p>
                    <span className="font-semibold">Cupo:</span> {grupo.cupo ?? "N/A"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GRUPOS YA INSCRITOS */}
        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-800">Mis grupos inscritos</h2>
            <p className="text-sm text-slate-500">
              Aquí puedes ver los grupos a los que ya perteneces.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {gruposInscritos.length > 0 ? (
              gruposInscritos.map((grupo) => (
                <div
                  key={grupo.id_grupo}
                  className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{grupo.nombre}</h3>
                      <p className="text-sm text-slate-500 mt-1">{grupo.materia}</p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {grupo.estado}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-slate-600">
                    <p>
                      <span className="font-semibold">Clave:</span> {grupo.clave_grupo}
                    </p>
                    <p>
                      <span className="font-semibold">Maestro:</span> {grupo.maestro}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
                <p className="text-sm text-slate-600">
                  Aún no estás inscrito a ningún grupo.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
