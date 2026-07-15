import { createClient } from '@supabase/supabase-js';

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes('your-project')) {
    throw new Error('Supabase environment variables are missing. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export function checkAdminPassword(request) {
  const expected = process.env.ADMIN_PASSWORD || 'Admin@123';
  const given = request.headers.get('x-admin-password') || '';
  return given === expected;
}
