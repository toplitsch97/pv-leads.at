import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Server-side client with service role key (bypasses RLS)
// Only use in Server Components, Server Actions, Route Handlers
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
