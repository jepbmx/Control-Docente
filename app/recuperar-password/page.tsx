"use client";

import { useState } from "react";
import Link from "next/link";

export default function RecuperarPasswordPage() {
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [resetUrl, setResetUrl] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje("");
    setResetUrl("");
    setCargando(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMensaje(data.error || "No se pudo procesar la solicitud");
        return;
      }

      setMensaje(data.message || "Solicitud procesada correctamente");
      if (data.resetUrl) {
        setResetUrl(data.resetUrl);
      }
    } catch (error) {
      console.error("Error en recuperación:", error);
      setMensaje("Error de conexión o del servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-indigo-100 px-4 py-8">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
        >
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-3">
            Recuperar contraseña
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            Ingresa tu correo para continuar
          </p>

          <label className="block text-gray-700 mb-2 font-medium">Correo</label>
          <input
            type="email"
            placeholder="usuario@correo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            disabled={cargando}
            className={`w-full p-3 rounded-xl text-white font-semibold transition ${
              cargando
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {cargando ? "Procesando..." : "Enviar solicitud"}
          </button>

          {mensaje && (
            <div className="mt-4 p-3 rounded-xl text-sm text-center font-medium bg-blue-50 text-blue-700 border border-blue-200">
              {mensaje}
            </div>
          )}

          {resetUrl && (
            <div className="mt-4 p-3 rounded-xl text-sm bg-yellow-50 text-yellow-800 border border-yellow-200">
              <p className="font-semibold mb-2">Link de prueba (desarrollo):</p>
              <a
                href={resetUrl}
                className="text-blue-600 underline break-all"
              >
                {resetUrl}
              </a>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Volver al login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
