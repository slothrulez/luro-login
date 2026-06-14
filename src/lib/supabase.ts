import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

// Fallback checking to prevent crashes if variables are somehow empty
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Luro Warning: VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY environment variables are missing! Authentication operations may fail.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
