"use client";

import { useState } from "react";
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

      // Leer primero como texto para evitar error si el backend manda HTML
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

      setMensaje("Login exitoso. Redirigiendo...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (error) {
      console.error("Error en login:", error);
      setMensaje("Error de conexión o del servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Iniciar Sesión
        </h1>

        <label className="block text-gray-700 mb-1 font-medium">Correo</label>
        <input
          type="email"
          placeholder="maestro@correo.com"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <label className="block text-gray-700 mb-1 font-medium">
          Contraseña
        </label>
        <input
          type="password"
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button
          type="submit"
          disabled={cargando}
          className={`w-full p-3 rounded-lg text-white font-semibold transition ${
            cargando
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {cargando ? "Ingresando..." : "Entrar"}
        </button>

        {mensaje && (
          <p
            className={`mt-4 text-center text-sm ${
              mensaje.includes("exitoso") ? "text-green-600" : "text-red-600"
            }`}
          >
            {mensaje}
          </p>
        )}
      </form>
    </div>
  );
}
