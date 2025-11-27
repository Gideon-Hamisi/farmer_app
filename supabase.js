import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://bqesmeobhkcibmdqwbbl.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxZXNtZW9iaGtjaWJtZHF3YmJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTUxMjEsImV4cCI6MjA3OTQ5MTEyMX0.pASEjjbeeAL-bVNslMg-VaKipQej1Kf1NdsfYBFUJF8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
