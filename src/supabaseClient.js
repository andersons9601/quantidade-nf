import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://mmkpsrilsgsqcpwilpbf.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_yti_lf3DEYIOgV6HNkzckA_c1Nrmv1c'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)