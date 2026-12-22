/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

// The publishable client key is public. Database policies enforce all privileges.
const url = import.meta.env.VITE_SUPABASE_URL ?? 'https://vdbxmxjaetbnvjfywjyl.supabase.co';
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_jsG4AiyUgM5R-EBTnvUIJw_SYQ2rRvU';

export const supabase = url?.startsWith('https://') && key?.startsWith('sb_publishable_')
  ? createClient(url, key, { auth: { detectSessionInUrl: false } })
  : null;
