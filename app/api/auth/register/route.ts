import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";

function generarSiguienteId(ids: string[], prefijo: string) {
  if (!ids.length) {
    return `${prefijo}001`;
  }

  const numeros = ids
    .filter((id) => id.startsWith(prefijo))
    .map((id) => {
      const numero = id.replace(prefijo, "");
      return parseInt(numero, 10);
    })
    .filter((n) => !isNaN(n));

  if (!numeros.length) {
    return `${prefijo}001`;
  }

  const maxNumero = Math.max(...numeros);
  const siguienteNumero = maxNumero + 1;

  return `${prefijo}${String(siguienteNumero).padStart(3, "0")}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { nombre, matricula, telefono, correo, password, rol } = body;

    // Validaciones básicas
    if (!nombre || !telefono || !correo || !password || !rol) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    if (rol === "alumno" && !matricula) {
      return NextResponse.json(
        { error: "La matrícula es obligatoria para alumno" },
        { status: 400 }
      );
    }

    // Verificar si el correo ya existe en Maestro
    const maestroExistente = await pool.query(
      'SELECT "ID" FROM public."Maestro" WHERE correo = $1',
      [correo]
    );

    // Verificar si el correo ya existe en Alumno
    const alumnoExistente = await pool.query(
      'SELECT "ID" FROM public."Alumno" WHERE correo = $1',
      [correo]
    );

    if (maestroExistente.rows.length > 0 || alumnoExistente.rows.length > 0) {
      return NextResponse.json(
        { error: "El correo ya está registrado" },
        { status: 409 }
      );
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // =========================
    // REGISTRO ALUMNO
    // =========================
    if (rol === "alumno") {
      const idsResult = await pool.query('SELECT "ID" FROM public."Alumno"');

      const ids = idsResult.rows.map((row: { ID: string }) => row.ID);
      const nuevoId = generarSiguienteId(ids, "A");

      console.log("🎓 Nuevo ID generado para Alumno:", nuevoId);

      const result = await pool.query(
        `
        INSERT INTO public."Alumno"
        ("ID", nombre, matricula, telefono, correo, password)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING "ID", nombre, matricula, telefono, correo
        `,
        [nuevoId, nombre, matricula, telefono, correo, hashedPassword]
      );

      return NextResponse.json(
        {
          message: "Alumno registrado correctamente",
          user: {
            ...result.rows[0],
            rol: "alumno",
          },
        },
        { status: 201 }
      );
    }

    // =========================
    // REGISTRO MAESTRO
    // =========================
    if (rol === "maestro") {
      const idsResult = await pool.query('SELECT "ID" FROM public."Maestro"');

      const ids = idsResult.rows.map((row: { ID: string }) => row.ID);
      const nuevoId = generarSiguienteId(ids, "M");

      console.log("👨‍🏫 Nuevo ID generado para Maestro:", nuevoId);

      const result = await pool.query(
        `
        INSERT INTO public."Maestro"
        ("ID", nombre, telefono, correo, password)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING "ID", nombre, telefono, correo
        `,
        [nuevoId, nombre, telefono, correo, hashedPassword]
      );

      return NextResponse.json(
        {
          message: "Maestro registrado correctamente",
          user: {
            ...result.rows[0],
            rol: "maestro",
          },
        },
        { status: 201 }
      );
    }

    return NextResponse.json({ error: "Rol inválido" }, { status: 400 });
  } catch (error) {
    console.error("💥 Error en registro:", error);

    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
