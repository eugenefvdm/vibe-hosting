import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { done } = await request.json();
  const result = await pool.query(
    "UPDATE todos SET done = $1 WHERE id = $2 RETURNING id, title, done",
    [Boolean(done), id]
  );
  if (result.rows.length === 0) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  return NextResponse.json({ todo: result.rows[0] });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await pool.query("DELETE FROM todos WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
