"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje("");
    setError("");

    if (!token) {
      setError("Token inválido o faltante");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setCargando(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "No se pudo actualizar la contraseña");
        return;
      }

      setMensaje(data.message || "Contraseña actualizada correctamente");

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      console.error("Error al resetear contraseña:", err);
      setError("Error de conexión o del servidor");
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
            Nueva contraseña
          </h1>

          <p className="text-sm text-gray-500 text-center mb-6">
            Escribe tu nueva contraseña
          </p>

          <label className="block text-gray-700 mb-2 font-medium">
            Nueva contraseña
          </label>
          <input
            type="password"
            placeholder="******"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <label className="block text-gray-700 mb-2 font-medium">
            Confirmar contraseña
          </label>
          <input
            type="password"
            placeholder="******"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
            {cargando ? "Actualizando..." : "Guardar nueva contraseña"}
          </button>

          {mensaje && (
            <div className="mt-4 p-3 rounded-xl text-sm text-center font-medium bg-green-50 text-green-700 border border-green-200">
              {mensaje}
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 rounded-xl text-sm text-center font-medium bg-red-50 text-red-700 border border-red-200">
              {error}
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
