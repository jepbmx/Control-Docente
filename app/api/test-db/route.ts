import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query("SELECT NOW()");

    return NextResponse.json({
      message: "Conexión exitosa a PostgreSQL",
      serverTime: result.rows[0],
    });
  } catch (error) {
    console.error("Error de conexión a PostgreSQL:", error);

    return NextResponse.json(
      {
        message: "Error al conectar con PostgreSQL",
        error: String(error),
      },
      { status: 500 }
    );
  }
}
