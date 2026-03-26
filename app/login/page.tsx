"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje("");
    setCargando(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, password }),
      });

      const text = await res.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("La API devolvió una respuesta inválida (no JSON)");
      }

      if (!res.ok) {
        setMensaje(data.error || "Error al iniciar sesión");
        return;
      }

      // 👇 Opcional por ahora: guardar usuario localmente para usarlo después
      localStorage.setItem("usuario", JSON.stringify(data.user));

      setMensaje("Login exitoso. Redirigiendo...");

      setTimeout(() => {
        if (data.user?.rol === "maestro") {
          router.push("/dashboard/maestro");
        } else if (data.user?.rol === "alumno") {
          router.push("/dashboard/alumno");
        } else {
          router.push("/dashboard");
        }
      }, 700);

    } catch (error) {
      console.error("Error en login:", error);
      setMensaje("Error de conexión o del servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-indigo-100 px-4 py-8">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-800">Iniciar Sesión</h1>
            <p className="text-sm text-gray-500 mt-2">
              Accede a tu cuenta de Control Docente
            </p>
          </div>

          <label className="block text-gray-700 mb-2 font-medium">Correo</label>
          <input
            type="email"
            placeholder="usuario@correo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <label className="block text-gray-700 mb-2 font-medium">
            Contraseña
          </label>
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <div className="flex justify-end mb-5">
            <Link
              href="/recuperar-password"
              className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <button
            type="submit"
            disabled={cargando}
            className={`w-full p-3 rounded-xl text-white font-semibold transition ${
              cargando
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {cargando ? "Ingresando..." : "Entrar"}
          </button>

          {mensaje && (
            <div
              className={`mt-4 p-3 rounded-xl text-sm text-center font-medium ${
                mensaje.includes("exitoso")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {mensaje}
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              ¿No tienes cuenta?{" "}
              <Link
                href="/registro"
                className="text-blue-600 font-semibold hover:underline"
              >
                Regístrate aquí
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
