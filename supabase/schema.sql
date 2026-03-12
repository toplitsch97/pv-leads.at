-- PV-Leads.at: Partner Leads Tabelle
-- Dieses SQL im Supabase SQL Editor ausführen

-- Partner Leads Tabelle
CREATE TABLE partner_leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company TEXT NOT NULL,
  contact TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  region TEXT NOT NULL,
  website TEXT,
  status TEXT NOT NULL DEFAULT 'neu' CHECK (status IN ('neu', 'kontaktiert', 'partner', 'abgelehnt')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Index für schnelle Filterung
CREATE INDEX idx_partner_leads_status ON partner_leads(status);
CREATE INDEX idx_partner_leads_created_at ON partner_leads(created_at DESC);

-- Updated_at automatisch aktualisieren
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_updated_at
  BEFORE UPDATE ON partner_leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- RLS aktivieren
ALTER TABLE partner_leads ENABLE ROW LEVEL SECURITY;

-- Anon-User dürfen nur INSERT (Formular-Submission)
CREATE POLICY "Allow anonymous insert" ON partner_leads
  FOR INSERT TO anon
  WITH CHECK (true);

-- Service Role hat vollen Zugriff (für Admin-CRM)
-- (Service Role Key umgeht RLS automatisch)
