
const SUPABASE_URL = "https://habfhkrotksemtekpsvd.supabase.co";
const SUPABASE_KEY = "https://habfhkrotksemtekpsvd.supabase.co/auth/v1/token?grant_type=password";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
