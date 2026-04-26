/**
 * Gratifyr – Supabase client configuration
 *
 * Replace the two placeholder values below with your project's real keys.
 * Find them in: Supabase dashboard → Project Settings → API
 *
 *   SUPABASE_URL  →  "Project URL"
 *   SUPABASE_KEY  →  "anon / public" key (safe to expose in the browser)
 *
 * IMPORTANT: Never put the service_role key here — that key must stay server-side only.
 */

const SUPABASE_URL = 'https://sdqghbfqkakpkjsgdfzm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkcWdoYmZxa2FrcGtqc2dkZnptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MTc1NzgsImV4cCI6MjA5MjA5MzU3OH0.Mj9gH1unAExQiiGWy0W6-I84i-xmFKoJ5EwZA4P9DKM';

window._supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
