import { NextResponse } from "next/server";
import { pool, ensureSchema } from "@/lib/db";

export async function GET() {
  await ensureSchema();
  const result = await pool.query("SELECT count(*)::int AS count FROM visits");
  return NextResponse.json({ count: result.rows[0].count });
}

export async function POST() {
  await ensureSchema();
  await pool.query("INSERT INTO visits DEFAULT VALUES");
  const result = await pool.query("SELECT count(*)::int AS count FROM visits");
  return NextResponse.json({ count: result.rows[0].count });
}
