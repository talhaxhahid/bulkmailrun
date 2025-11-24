import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://hloeyzilpfvsxeoazxdb.supabase.co"
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhsb2V5emlscGZ2c3hlb2F6eGRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMDA4OTEsImV4cCI6MjA3OTU3Njg5MX0.xCuq9pq6k_tSPWPCLM-IvYI31MMM4KCU2-sNkQYVc1k"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
