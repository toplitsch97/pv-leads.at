"use server";

import { cookies } from "next/headers";
import { supabaseAdmin } from "@/lib/supabase-server";

const ADMIN_COOKIE = "admin_session";

export async function loginAdmin(email: string, password: string) {
  // Simple admin auth: check against env variable
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return { success: false, error: "Admin-Zugangsdaten nicht konfiguriert." };
  }

  if (email !== adminEmail || password !== adminPassword) {
    return { success: false, error: "Ungültige Zugangsdaten." };
  }

  // Create a simple session token
  const token = Buffer.from(`${email}:${Date.now()}`).toString("base64");

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 8, // 8 hours
    path: "/",
  });

  return { success: true };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE);
  return !!session?.value;
}

export async function getPartnerLeads(statusFilter?: string) {
  let query = supabaseAdmin
    .from("partner_leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (statusFilter && statusFilter !== "alle") {
    query = query.eq("status", statusFilter);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching leads:", error);
    return [];
  }

  return data ?? [];
}

export async function updateLeadStatus(id: string, status: string) {
  const { error } = await supabaseAdmin
    .from("partner_leads")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Error updating lead:", error);
    return { success: false };
  }

  return { success: true };
}

export async function updateLeadNotes(id: string, notes: string) {
  const { error } = await supabaseAdmin
    .from("partner_leads")
    .update({ notes })
    .eq("id", id);

  if (error) {
    console.error("Error updating notes:", error);
    return { success: false };
  }

  return { success: true };
}

export async function deleteLead(id: string) {
  const { error } = await supabaseAdmin
    .from("partner_leads")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting lead:", error);
    return { success: false };
  }

  return { success: true };
}
