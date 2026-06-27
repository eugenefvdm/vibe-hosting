import { NextResponse } from "next/server";
import { pool, ensureSchema } from "@/lib/db";

export async function GET() {
  await ensureSchema();
  const result = await pool.query(
    "SELECT id, title, done FROM todos ORDER BY id DESC"
  );
  return NextResponse.json({ todos: result.rows });
}

export async function POST(request: Request) {
  await ensureSchema();
  const { title } = await request.json();
  if (!title || typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }
  const result = await pool.query(
    "INSERT INTO todos (title) VALUES ($1) RETURNING id, title, done",
    [title.trim()]
  );
  return NextResponse.json({ todo: result.rows[0] }, { status: 201 });
}
