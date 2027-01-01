import { notFound } from "next/navigation";
import { RESOURCE_MAP } from "@/lib/admin-resources";
import ResourceFormPage from "../../ResourceFormPage";

export const dynamic = "force-dynamic";

export default async function AdminResourceCreatePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  const config = RESOURCE_MAP[resource];
  if (!config) {
    notFound();
  }
  return <ResourceFormPage config={config} />;
}
