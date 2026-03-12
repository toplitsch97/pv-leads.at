"use server";

import { supabase } from "@/lib/supabase";

interface PartnerFormData {
  company: string;
  contact: string;
  email: string;
  phone: string;
  region: string;
  website: string;
}

export async function submitPartnerLead(data: PartnerFormData) {
  const { error } = await supabase.from("partner_leads").insert({
    company: data.company.trim(),
    contact: data.contact.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    region: data.region.trim(),
    website: data.website?.trim() || null,
  });

  if (error) {
    console.error("Supabase insert error:", error);
    return { success: false, error: "Fehler beim Speichern. Bitte versuchen Sie es erneut." };
  }

  return { success: true };
}
