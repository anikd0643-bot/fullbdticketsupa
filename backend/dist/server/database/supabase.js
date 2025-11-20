import { createClient } from "@supabase/supabase-js";
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase environment variables");
}
// Client for frontend (anon key)
export const supabaseClient = createClient(supabaseUrl, supabaseKey);
// Service client for backend (service role key)
export const supabaseServiceClient = createClient(supabaseUrl, supabaseServiceKey || supabaseKey);
export { createClient } from "@supabase/supabase-js";
//# sourceMappingURL=supabase.js.map