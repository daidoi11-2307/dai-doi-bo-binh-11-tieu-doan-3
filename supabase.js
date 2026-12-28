"use strict";

const SUPABASE_URL = "https://etbczslniaqsivyogdpw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_dWdnGOcGfzXYTzGzl2AATA_tvHpg8aH";

if (!window.supabase?.createClient) {
    throw new Error("BBB11: Chưa tải được thư viện Supabase!");
}

if (!SUPABASE_URL.startsWith("https://") || !SUPABASE_ANON_KEY) {
    throw new Error("BBB11: Vui lòng kiểm tra URL và Key!");
}

if (!window.supabaseClient) {
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY,
        {
            auth: {
                autoRefreshToken: true,
                persistSession: true,
                detectSessionInUrl: true,
                storage: window.localStorage
            }
        }
    );
}

console.log("BBB11: Supabase Client sẵn sàng:", !!window.supabaseClient);

