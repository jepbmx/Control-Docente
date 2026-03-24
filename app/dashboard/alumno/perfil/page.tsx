"use client";

import { useState } from "react";
import Sidebar from "@/components/common/Sidebar";
import Topbar from "@/components/common/Topbar";
import LogoutButton from "@/components/common/LogoutButton";
import ErrorAlert from "@/components/common/ErrorAlert";

export default function AlumnoPerfilPage() {
  const [passwordActual, setPasswordActual] = useState("");
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!passwordActual || !nuevaPassword || !confirmarPassword) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (nuevaPassword.length < 6) {
      setError("La nueva contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (nuevaPassword !== confirmarPassword) {
      setError("La confirmación de contraseña no coincide.");
      return;
    }

    // Luego conectamos a tu API real
    setSuccess("Contraseña actualizada correctamente (modo visual).");

    setPasswordActual("");
    setNuevaPassword("");
    setConfirmarPassword("");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <Sidebar role="alumno" />

      <main className="flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <Topbar
            title="Perfil del Alumno"
            subtitle="Actualiza tu contraseña y administra tu sesión."
          />
          <div className="self-start md:self-auto">
            <LogoutButton />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 max-w-3xl">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Datos del usuario</h3>
            <p className="text-sm text-slate-500 mt-1">
              Aquí podrás actualizar tu contraseña.
            </p>
          </div>

          <div className="mb-6 rounded-xl bg-slate-100 p-4">
            <p className="font-semibold text-slate-800">Carlos Alumno</p>
            <p className="text-sm text-slate-500">carlos.alumno@controldocente.com</p>
          </div>

          <ErrorAlert message={error} />

          {success && (
            <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              ✅ {success}
            </div>
          )}

          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Contraseña actual
              </label>
              <input
                type="password"
                value={passwordActual}
                onChange={(e) => setPasswordActual(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Ingresa tu contraseña actual"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Nueva contraseña
              </label>
              <input
                type="password"
                value={nuevaPassword}
                onChange={(e) => setNuevaPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Ingresa la nueva contraseña"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Confirmar nueva contraseña
              </label>
              <input
                type="password"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Confirma la nueva contraseña"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 transition"
            >
              Guardar cambios
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
