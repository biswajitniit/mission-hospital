import { notFound } from "next/navigation";
import { RESOURCE_MAP } from "@/lib/admin-resources";
import ResourceManager from "../ResourceManager";

export const dynamic = "force-dynamic";

export default async function AdminResourcePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  const config = RESOURCE_MAP[resource];
  if (!config) {
    notFound();
  }
  return <ResourceManager config={config} />;
}
