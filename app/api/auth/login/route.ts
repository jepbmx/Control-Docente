import { NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { correo, password } = body;

    console.log("📩 Correo recibido:", correo);
    console.log("🔑 Password recibida:", password);

    if (!correo || !password) {
      return NextResponse.json(
        { error: "Correo y contraseña son obligatorios" },
        { status: 400 }
      );
    }

    // Buscar primero en Maestro
    const maestroResult = await pool.query(
      'SELECT * FROM public."Maestro" WHERE correo = $1 LIMIT 1',
      [correo]
    );

    console.log("👨‍🏫 Resultados en Maestro:", maestroResult.rows.length);

    if (maestroResult.rows.length > 0) {
      const maestro = maestroResult.rows[0];

      console.log("✅ Usuario encontrado en Maestro:", maestro.correo);
      console.log("🔒 Hash guardado en Maestro:", maestro.password);
      console.log("📏 Longitud hash Maestro:", maestro.password?.length);

      const passwordValida = await bcrypt.compare(password, maestro.password);

      console.log("🧪 ¿Password válida en Maestro?:", passwordValida);

      if (!passwordValida) {
        return NextResponse.json(
          { error: "Contraseña incorrecta (Maestro)" },
          { status: 401 }
        );
      }

      return NextResponse.json(
        {
          message: "Login exitoso",
          user: {
            id: maestro.ID || maestro.id || maestro["ID"],
            nombre: maestro.nombre,
            correo: maestro.correo,
            rol: "maestro",
          },
        },
        { status: 200 }
      );
    }

    // Buscar en Alumno
    const alumnoResult = await pool.query(
      'SELECT * FROM public."Alumno" WHERE correo = $1 LIMIT 1',
      [correo]
    );

    console.log("🎓 Resultados en Alumno:", alumnoResult.rows.length);

    if (alumnoResult.rows.length > 0) {
      const alumno = alumnoResult.rows[0];

      console.log("✅ Usuario encontrado en Alumno:", alumno.correo);
      console.log("🔒 Hash guardado en Alumno:", alumno.password);
      console.log("📏 Longitud hash Alumno:", alumno.password?.length);

      const passwordValida = await bcrypt.compare(password, alumno.password);

      console.log("🧪 ¿Password válida en Alumno?:", passwordValida);

      if (!passwordValida) {
        return NextResponse.json(
          { error: "Contraseña incorrecta (Alumno)" },
          { status: 401 }
        );
      }

      return NextResponse.json(
        {
          message: "Login exitoso",
          user: {
            id: alumno.ID || alumno.id || alumno["ID"],
            nombre: alumno.nombre,
            correo: alumno.correo,
            rol: "alumno",
          },
        },
        { status: 200 }
      );
    }

    console.log("❌ Usuario no encontrado en Maestro ni Alumno");

    return NextResponse.json(
      { error: "Usuario no encontrado" },
      { status: 404 }
    );
  } catch (error) {
    console.error("💥 Error en login:", error);

    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
