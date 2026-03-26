import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import {
  getResetToken,
  deleteResetToken,
  cleanupExpiredTokens,
} from "@/lib/resetTokens";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { token, password } = body;

    if (!token || !password) {
      return NextResponse.json(
        { error: "Token y nueva contraseña son obligatorios" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 6 caracteres" },
        { status: 400 }
      );
    }

    cleanupExpiredTokens();

    const tokenData = getResetToken(token);

    if (!tokenData) {
      return NextResponse.json(
        { error: "Token inválido o expirado" },
        { status: 400 }
      );
    }

    if (tokenData.expiresAt < Date.now()) {
      deleteResetToken(token);

      return NextResponse.json(
        { error: "El token ha expirado" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (tokenData.rol === "maestro") {
      await pool.query(
        'UPDATE public."Maestro" SET password = $1 WHERE correo = $2',
        [hashedPassword, tokenData.correo]
      );
    } else {
      await pool.query(
        'UPDATE public."Alumno" SET password = $1 WHERE correo = $2',
        [hashedPassword, tokenData.correo]
      );
    }

    // Invalidar token después de usarlo
    deleteResetToken(token);

    return NextResponse.json(
      { message: "Contraseña actualizada correctamente" },
      { status: 200 }
    );
  } catch (error) {
    console.error("💥 Error en reset-password:", error);

    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
