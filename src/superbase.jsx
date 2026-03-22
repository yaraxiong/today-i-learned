import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://njonadefrxrbamqcbynj.supabase.co";
const supabaseKey = "sb_publishable_gS5avfZInAwKbI8ghokUHw_awk1BgJ6";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
