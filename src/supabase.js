// SiKampus — Supabase Client
// Replace these with your Supabase project credentials
const SUPABASE_URL = '';
const SUPABASE_ANON_KEY = '';

let supabase = null;

export function initSupabase(url, key) {
  // Will be initialized when user provides credentials
  // For now, app runs on localStorage store
  if (url && key) {
    // Dynamic import of Supabase client would go here
    console.log('[SiKampus] Supabase mode: credentials provided');
  }
}

export function getSupabase() {
  return supabase;
}

export function isSupabaseEnabled() {
  return supabase !== null;
}
