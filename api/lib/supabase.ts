import { createClient } from '@supabase/supabase-js';

// TODO: Replace with your Supabase project credentials
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseServiceKey);
