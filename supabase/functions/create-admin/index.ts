// Supabase Edge Function: username-login
// Configure SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY as function secrets.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
  try {
    const { username, password } = await req.json();
    if (typeof username !== "string" || typeof password !== "string" || !username.trim() || !password) {
      return Response.json({ error: "Invalid login" }, { status: 400, headers: cors });
    }
    const url = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin = createClient(url, serviceKey);
    const { data: profile } = await admin.from("profiles").select("id").eq("username", username.trim()).maybeSingle();
    if (!profile) return Response.json({ error: "Invalid login" }, { status: 401, headers: cors });
    const { data: userData } = await admin.auth.admin.getUserById(profile.id);
    const email = userData.user?.email;
    if (!email) return Response.json({ error: "Invalid login" }, { status: 401, headers: cors });
    const publicClient = createClient(url, anonKey);
    const { data, error } = await publicClient.auth.signInWithPassword({ email, password });
    if (error) return Response.json({ error: "Invalid login" }, { status: 401, headers: cors });
    return Response.json({ session: data.session, user: data.user }, { headers: { ...cors, "Content-Type": "application/json" } });
  } catch {
    return Response.json({ error: "Invalid login" }, { status: 400, headers: cors });
  }
});
