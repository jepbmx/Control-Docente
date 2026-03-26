import { NextResponse } from "next/server";
import crypto from "crypto";
import pool from "@/lib/db";
import {
  saveResetToken,
  cleanupExpiredTokens,
} from "@/lib/resetTokens";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { correo } = body;

    if (!correo) {
      return NextResponse.json(
        { error: "El correo es obligatorio" },
        { status: 400 }
      );
    }

    cleanupExpiredTokens();

    // Buscar en Maestro
    const maestroResult = await pool.query(
      'SELECT correo FROM public."Maestro" WHERE correo = $1 LIMIT 1',
      [correo]
    );

    // Buscar en Alumno
    const alumnoResult = await pool.query(
      'SELECT correo FROM public."Alumno" WHERE correo = $1 LIMIT 1',
      [correo]
    );

    let rol: "alumno" | "maestro" | null = null;

    if (maestroResult.rows.length > 0) {
      rol = "maestro";
    } else if (alumnoResult.rows.length > 0) {
      rol = "alumno";
    }

    if (!rol) {
      return NextResponse.json(
        { error: "No existe una cuenta con ese correo" },
        { status: 404 }
      );
    }

    // Generar token seguro
    const token = crypto.randomBytes(32).toString("hex");

    // Expira en 15 minutos
    const expiresAt = Date.now() + 15 * 60 * 1000;

    // Guardar en memoria
    saveResetToken(token, {
      correo,
      rol,
      expiresAt,
    });

    // Link de prueba para desarrollo
    const resetUrl = `http://localhost:3000/reset-password?token=${token}`;

    return NextResponse.json(
      {
        message: "Solicitud procesada correctamente.",
        resetUrl, // ⚠️ Solo para desarrollo
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("💥 Error en forgot-password:", error);

    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
