"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegistroPage() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [rol, setRol] = useState<"alumno" | "maestro">("alumno");
  const [codigoMaestro, setCodigoMaestro] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleRegistro = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje("");

    if (password !== confirmarPassword) {
      setMensaje("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      setMensaje("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (!telefono.trim()) {
      setMensaje("El teléfono es obligatorio");
      return;
    }

    if (rol === "alumno" && !matricula.trim()) {
      setMensaje("La matrícula es obligatoria para alumnos");
      return;
    }

    setCargando(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          correo,
          telefono,
          matricula,
          password,
          rol,
          codigoMaestro,
        }),
      });

      const text = await res.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("La API devolvió una respuesta inválida");
      }

      if (!res.ok) {
        setMensaje(data.error || "Error al registrar usuario");
        return;
      }

      setMensaje("Registro exitoso. Redirigiendo al login...");
      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (error) {
      console.error("Error en registro:", error);
      setMensaje("Error de conexión o del servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-100 via-white to-blue-100 px-4 py-8">
      <div className="w-full max-w-lg">
        <form
          onSubmit={handleRegistro}
          className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
        >
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-800">Crear Cuenta</h1>
            <p className="text-sm text-gray-500 mt-2">
              Regístrate como alumno o maestro
            </p>
          </div>

          <label className="block text-gray-700 mb-2 font-medium">Nombre</label>
          <input
            type="text"
            placeholder="Tu nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <label className="block text-gray-700 mb-2 font-medium">Correo</label>
          <input
            type="email"
            placeholder="usuario@correo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <label className="block text-gray-700 mb-2 font-medium">Teléfono</label>
          <input
            type="text"
            placeholder="Ej. 5512345678"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <label className="block text-gray-700 mb-2 font-medium">Rol</label>
          <select
            value={rol}
            onChange={(e) => setRol(e.target.value as "alumno" | "maestro")}
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="alumno">Alumno</option>
            <option value="maestro">Maestro</option>
          </select>

          {rol === "alumno" && (
            <>
              <label className="block text-gray-700 mb-2 font-medium">
                Matrícula
              </label>
              <input
                type="text"
                placeholder="Ej. A2026001"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </>
          )}

          {rol === "maestro" && (
            <>
              <label className="block text-gray-700 mb-2 font-medium">
                Código de registro para maestro
              </label>
              <input
                type="text"
                placeholder="Ingresa el código especial"
                value={codigoMaestro}
                onChange={(e) => setCodigoMaestro(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl mb-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </>
          )}

          <label className="block text-gray-700 mb-2 font-medium">
            Contraseña
          </label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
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
            placeholder="Repite tu contraseña"
            value={confirmarPassword}
            onChange={(e) => setConfirmarPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl mb-5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            disabled={cargando}
            className={`w-full p-3 rounded-xl text-white font-semibold transition ${
              cargando
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {cargando ? "Registrando..." : "Crear cuenta"}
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
              ¿Ya tienes cuenta?{" "}
              <Link
                href="/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Inicia sesión
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
