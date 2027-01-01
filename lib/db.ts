import mysql from "mysql2/promise";

const globalForDb = globalThis as unknown as {
  __tmhPool?: mysql.Pool;
};

export function getPool(): mysql.Pool {
  if (!globalForDb.__tmhPool) {
    globalForDb.__tmhPool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "themissionhospital",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: "utf8mb4",
    });
  }
  return globalForDb.__tmhPool;
}

export async function query<T = unknown>(
  sql: string,
  params: unknown[] = []
): Promise<T> {
  const [rows] = await getPool().execute(sql, params as never[]);
  return rows as T;
}
