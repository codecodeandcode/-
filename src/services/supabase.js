import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://mwrjahclhglcvpxsjfgw.supabase.co";
const supabaseKey = `sb_publishable_u2c8N5T8-l7C4eFGkXq1rA_oQzedN61`;
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
