import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

type Row = Database["public"]["Tables"]["enquiries"]["Insert"];

export async function insertEnquiry(row: Row) {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Backend is not configured");
  const client = createClient<Database>(url, key, { auth: { persistSession: false } });
  const { error } = await client.from("enquiries").insert(row);
  if (error) {
    console.error("enquiry insert failed", error.message);
    throw new Error("We couldn't send your enquiry. Please try again or call the school.");
  }
}
