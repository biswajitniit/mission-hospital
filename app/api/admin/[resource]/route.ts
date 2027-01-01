import bcrypt from "bcryptjs";
import type { ResultSetHeader } from "mysql2";
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { query } from "@/lib/db";
import { RESOURCE_MAP, type ResourceConfig } from "@/lib/admin-resources";

function buildSelectColumns(res: ResourceConfig): string {
  const excluded = new Set(res.excludeFromSelect || []);
  const cols = new Set<string>(["id", "createdAt", "updatedAt"]);
  res.columns.forEach((c) => cols.add(c.key));
  res.fields.forEach((f) => cols.add(f.name));
  const selected = Array.from(cols)
    .filter((c) => !excluded.has(c))
    .map((c) => `t.\`${c}\``);

  res.fields.forEach((f, idx) => {
    if (f.type === "relation" && f.relation) {
      selected.push(
        `rel_${idx}.\`${f.relation.labelColumn}\` AS \`${f.relation.alias}\``
      );
    }
  });
  return selected.join(", ");
}

function buildJoins(res: ResourceConfig): string {
  return res.fields
    .map((f, idx) => {
      if (f.type !== "relation" || !f.relation) return "";
      return `LEFT JOIN \`${f.relation.table}\` AS rel_${idx} ON t.\`${f.name}\` = rel_${idx}.\`${f.relation.valueColumn}\``;
    })
    .filter(Boolean)
    .join(" ");
}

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

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resource } = await context.params;
  const config = RESOURCE_MAP[resource];
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  try {
    const search = request.nextUrl.searchParams.get("q")?.trim() || "";
    const page = Math.max(1, Number(request.nextUrl.searchParams.get("page") || 1));
    const pageSize = Math.min(
      100,
      Math.max(1, Number(request.nextUrl.searchParams.get("pageSize") || 15))
    );
    const offset = (page - 1) * pageSize;

    let whereSql = "";
    const params: unknown[] = [];
    if (search && config.searchable.length > 0) {
      const likes = config.searchable.map((col) => `t.\`${col}\` LIKE ?`);
      whereSql = `WHERE (${likes.join(" OR ")})`;
      config.searchable.forEach(() => params.push(`%${search}%`));
    }

    const joins = buildJoins(config);
    const selectCols = buildSelectColumns(config);

    const countRows = await query<Array<{ total: number }>>(
      `SELECT COUNT(*) AS total FROM \`${config.table}\` AS t ${whereSql}`,
      params
    );
    const total = Number(countRows[0]?.total || 0);

    const rows = await query<Array<Record<string, unknown>>>(
      `SELECT ${selectCols} FROM \`${config.table}\` AS t ${joins} ${whereSql} ORDER BY t.\`${config.orderBy}\` ${config.orderDir} LIMIT ${pageSize} OFFSET ${offset}`,
      params
    );

    // Fetch relation dropdown options
    const relations: Record<string, Array<{ value: string; label: string }>> = {};
    for (const f of config.fields) {
      if (f.type === "relation" && f.relation) {
        const optRows = await query<Array<Record<string, string>>>(
          `SELECT \`${f.relation.valueColumn}\` AS value, \`${f.relation.labelColumn}\` AS label FROM \`${f.relation.table}\` ORDER BY \`${f.relation.labelColumn}\` ASC`
        );
        relations[f.name] = optRows.map((r) => ({
          value: String(r.value),
          label: String(r.label),
        }));
      }
    }

    return NextResponse.json({
      rows,
      total,
      page,
      pageSize,
      relations,
    });
  } catch (err) {
    console.error(`GET /api/admin/${resource} error:`, err);
    return NextResponse.json(
      { error: "Database query failed." },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resource } = await context.params;
  const config = RESOURCE_MAP[resource];
  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;

    const cols: string[] = [];
    const placeholders: string[] = [];
    const values: unknown[] = [];

    for (const field of config.fields) {
      let val: unknown;
      if (config.passwordField && field.name === config.passwordField) {
        const rawPw = String(body[field.name] || "");
        if (!rawPw) {
          return NextResponse.json(
            { error: "Password is required when creating a new record." },
            { status: 400 }
          );
        }
        val = await bcrypt.hash(rawPw, 10);
      } else {
        const raw =
          body[field.name] !== undefined
            ? body[field.name]
            : field.defaultValue;
        val = normalizeValue(raw, field.type, field.required);
        if (field.required && (val === "" || val === null)) {
          return NextResponse.json(
            { error: `${field.label} is required.` },
            { status: 400 }
          );
        }
      }

      cols.push(`\`${field.name}\``);
      placeholders.push("?");
      values.push(val);
    }

    cols.push("`createdAt`", "`updatedAt`");
    placeholders.push("NOW(3)", "NOW(3)");

    const result = await query<ResultSetHeader>(
      `INSERT INTO \`${config.table}\` (${cols.join(", ")}) VALUES (${placeholders.join(", ")})`,
      values
    );

    return NextResponse.json({ id: result.insertId }, { status: 201 });
  } catch (err: unknown) {
    const mysqlErr = err as { code?: string; sqlMessage?: string };
    if (mysqlErr.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "A record with that unique value already exists." },
        { status: 409 }
      );
    }
    if (mysqlErr.code === "ER_NO_REFERENCED_ROW_2") {
      return NextResponse.json(
        { error: "Selected related record does not exist." },
        { status: 400 }
      );
    }
    console.error(`POST /api/admin/${resource} error:`, err);
    return NextResponse.json(
      { error: mysqlErr.sqlMessage || "Failed to create record." },
      { status: 500 }
    );
  }
}
