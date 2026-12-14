
const SUPABASE_URL = "https://habfhkrotksemtekpsvd.supabase.co";
const SUPABASE_KEY = "habfhkrotksemtekpsvd.supabase.co/auth/v1/token?grant_type=password:1 ";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
