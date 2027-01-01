import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";
import AdminShell from "./AdminShell";

export default async function AdminPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireAdmin();
  return <AdminShell user={session}>{children}</AdminShell>;
}
