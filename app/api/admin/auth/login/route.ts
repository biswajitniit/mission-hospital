import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import {
  createSessionToken,
  getSessionCookieOptions,
} from "@/lib/auth";

type AdminRow = {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
  avatar: string | null;
  status: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const rows = await query<AdminRow[]>(
      "SELECT id, email, password, name, role, avatar, status FROM `admins` WHERE LOWER(email) = ? LIMIT 1",
      [email]
    );

    const admin = rows[0];
    if (!admin) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (admin.status !== "ACTIVE") {
      return NextResponse.json(
        { error: "This admin account is inactive." },
        { status: 403 }
      );
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await query("UPDATE `admins` SET `lastLogin` = NOW(3), `updatedAt` = NOW(3) WHERE `id` = ?", [
      admin.id,
    ]);

    const token = createSessionToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
      avatar: admin.avatar,
    });

    const response = NextResponse.json({
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
        avatar: admin.avatar,
      },
    });
    response.cookies.set(getSessionCookieOptions().name, token, getSessionCookieOptions());
    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Unable to sign in. Check database connection." },
      { status: 500 }
    );
  }
}
