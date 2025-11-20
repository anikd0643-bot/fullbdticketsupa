import { createClient } from "@supabase/supabase-js";

// Load environment variables
const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

console.log("Supabase Config:", {
  url: supabaseUrl ? "✓ Present" : "✗ Missing",
  anonKey: supabaseKey ? "✓ Present" : "✗ Missing",
  serviceKey: supabaseServiceKey ? "✓ Present" : "✗ Missing"
});

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables. Check .env file.");
}

// Client for frontend (anon key)
export const supabaseClient = createClient(supabaseUrl, supabaseKey);

// Service client for backend (service role key)
export const supabaseServiceClient = createClient(
  supabaseUrl,
  supabaseServiceKey || supabaseKey,
);

export { createClient } from "@supabase/supabase-js";
