import { redirect } from "next/navigation";
import { isAdminAuthenticated, getPartnerLeads } from "@/app/actions/auth";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }

  const leads = await getPartnerLeads();

  return <AdminDashboard initialLeads={leads} />;
}
