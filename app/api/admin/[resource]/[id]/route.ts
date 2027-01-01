import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { RESOURCE_MAP } from "@/lib/admin-resources";

function normalizeValue(
  raw: unknown,
  type: string,
  required?: boolean
): unknown {
  if (type === "checkbox") {
    return raw === true || raw === 1 || raw === "1" || raw === "true" ? 1 : 0;
  }
  if (type === "number" || type === "relation") {
    if (raw === "" || raw === null || raw === undefined) {
      return type === "number" ? 0 : null;
    }
    const n = Number(raw);
    return Number.isFinite(n) ? n : type === "number" ? 0 : null;
  }
  if (type === "date") {
    if (!raw || String(raw).trim() === "") return null;
    const d = new Date(String(raw));
    if (Number.isNaN(d.getTime())) return null;
    return d.toISOString().slice(0, 19).replace("T", " ");
  }
  if (raw === undefined || raw === null) return required ? "" : null;
  const s = String(raw).trim();
  if (s === "") return required ? "" : null;
  return s;
}

function parseNumericId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resource, id } = await context.params;
  const numericId = parseNumericId(id);
  if (numericId === null) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
  const config = RESOURCE_MAP[resource];
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  const excluded = new Set(config.excludeFromSelect || []);
  const cols = Array.from(
    new Set(["id", "createdAt", "updatedAt", ...config.fields.map((f) => f.name)])
  )
    .filter((c) => !excluded.has(c))
    .map((c) => `\`${c}\``)
    .join(", ");

  const rows = await query<Array<Record<string, unknown>>>(
    `SELECT ${cols} FROM \`${config.table}\` WHERE \`id\` = ? LIMIT 1`,
    [numericId]
  );
  if (!rows[0]) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ row: rows[0] });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resource, id } = await context.params;
  const numericId = parseNumericId(id);
  if (numericId === null) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
  const config = RESOURCE_MAP[resource];
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const sets: string[] = [];
    const values: unknown[] = [];

    for (const field of config.fields) {
      if (config.passwordField && field.name === config.passwordField) {
        const rawPw = String(body[field.name] || "").trim();
        if (!rawPw) continue; // Keep existing password if blank
        const hashed = await bcrypt.hash(rawPw, 10);
        sets.push(`\`${field.name}\` = ?`);
        values.push(hashed);
        continue;
      }

      if (!(field.name in body)) continue;
      const val = normalizeValue(body[field.name], field.type, field.required);
      if (field.required && (val === "" || val === null)) {
        return NextResponse.json(
          { error: `${field.label} is required.` },
          { status: 400 }
        );
      }
      sets.push(`\`${field.name}\` = ?`);
      values.push(val);
    }

    if (sets.length === 0) {
      return NextResponse.json(
        { error: "No fields provided to update." },
        { status: 400 }
      );
    }

    sets.push("`updatedAt` = NOW(3)");
    values.push(numericId);

    await query(
      `UPDATE \`${config.table}\` SET ${sets.join(", ")} WHERE \`id\` = ?`,
      values
    );

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const mysqlErr = err as { code?: string; sqlMessage?: string };
    if (mysqlErr.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "Another record with that unique value already exists." },
        { status: 409 }
      );
    }
    console.error(`PUT /api/admin/${resource}/${id} error:`, err);
    return NextResponse.json(
      { error: mysqlErr.sqlMessage || "Failed to update record." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resource, id } = await context.params;
  const numericId = parseNumericId(id);
  if (numericId === null) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
  const config = RESOURCE_MAP[resource];
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  if (resource === "admins" && numericId === Number(session.id)) {
    return NextResponse.json(
      { error: "You cannot delete the currently signed-in admin account." },
      { status: 400 }
    );
  }

  try {
    await query(`DELETE FROM \`${config.table}\` WHERE \`id\` = ?`, [numericId]);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const mysqlErr = err as { code?: string; sqlMessage?: string };
    if (mysqlErr.code === "ER_ROW_IS_REFERENCED_2") {
      return NextResponse.json(
        { error: "Cannot delete this record because other records reference it." },
        { status: 409 }
      );
    }
    console.error(`DELETE /api/admin/${resource}/${id} error:`, err);
    return NextResponse.json(
      { error: mysqlErr.sqlMessage || "Failed to delete record." },
      { status: 500 }
    );
  }
}
