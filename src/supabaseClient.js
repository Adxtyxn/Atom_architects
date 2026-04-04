import { createClient } from '@supabase/supabase-js'

// You can find these keys in your Supabase Dashboard under Settings -> API
const supabaseUrl = 'https://clnvpuuwrounsajurdvm.supabase.co'
const supabaseAnonKey = 'sb_publishable_hAa1l8R2cUoINtp9tthQBg_oIrC-s0c'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)