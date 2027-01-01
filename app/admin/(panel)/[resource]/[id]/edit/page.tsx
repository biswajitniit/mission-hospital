import { notFound } from "next/navigation";
import { RESOURCE_MAP } from "@/lib/admin-resources";
import ResourceFormPage from "../../../ResourceFormPage";

export const dynamic = "force-dynamic";

export default async function AdminResourceEditPage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await params;
  const config = RESOURCE_MAP[resource];
  if (!config || !/^\d+$/.test(id)) {
    notFound();
  }
  return <ResourceFormPage config={config} recordId={id} />;
}
