import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseServiceRoleKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY

console.log('Environment check:', {
  url: supabaseUrl,
  hasKey: !!supabaseServiceRoleKey,
  keyLength: supabaseServiceRoleKey?.length
});

// Fallback for development/demo purposes
const defaultUrl = 'https://demo.supabase.co' // This won't work but prevents the URL error
const defaultKey = 'demo-key' // This won't work but prevents the URL error

const finalUrl = supabaseUrl || defaultUrl
const finalKey = supabaseServiceRoleKey || defaultKey

// Only warn if using fallbacks
if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.warn('⚠️ Missing Supabase environment variables. Using fallback values that will not work for authentication.')
  console.warn('Please add your actual Supabase URL and service role key to .env.local:')
  console.warn('VITE_SUPABASE_URL=https://your-project-ref.supabase.co')
  console.warn('VITE_SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here')
}

export const supabase = createClient(finalUrl, finalKey, {
  auth: {
    // Using service role key - bypass RLS for hackathon demo
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false
  }
})

// Export a function to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseServiceRoleKey && supabaseUrl !== defaultUrl)
}