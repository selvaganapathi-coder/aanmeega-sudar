/**
 * Public Supabase connection for the Pages worker (same project and publishable key the
 * browser already uses). scripts/worker-config.mjs fills these in from the build environment
 * (.env.production.local or process env) before the worker is compiled. Never put a
 * service_role key here. When empty, the worker leaves the prerendered HTML unchanged.
 */
export const EDGE_SUPABASE_URL = ''
export const EDGE_SUPABASE_ANON_KEY = ''
