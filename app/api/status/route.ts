import { NextResponse } from "next/server";
import { pool, ensureSchema } from "@/lib/db";

export async function GET() {
  try {
    await ensureSchema();
    const result = await pool.query("SELECT version(), now()");
    return NextResponse.json({
      connected: true,
      version: result.rows[0].version,
      time: result.rows[0].now,
    });
  } catch (err) {
    return NextResponse.json(
      { connected: false, error: (err as Error).message },
      { status: 500 }
    );
  }
}
