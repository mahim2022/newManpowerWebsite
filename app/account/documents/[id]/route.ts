import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { RESUME_BUCKET } from "@/lib/marketplace";

const headers = {
  "Cache-Control": "private, no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  Vary: "Cookie",
};

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const missing = () => new Response(null, { status: 404, headers });
  const config = getSupabaseEnv();
  if (!config || !/^[a-f0-9-]{36}$/i.test(id)) return missing();
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return missing();
  const lookup = () => db.from("worker_documents").select("storage_path,original_name")
    .eq("id", id).eq("user_id", user.id).maybeSingle();
  const { data: file } = await lookup();
  if (!file || !file.storage_path.startsWith(user.id + "/")) return missing();
  const parts = file.storage_path.split("/");
  if (parts.length !== 2 || !/^[\w.-]+$/.test(parts[1]) || /^\.+$/.test(parts[1])) return missing();
  const { data: { session } } = await db.auth.getSession();
  if (!session) return missing();
  const url = new URL("/storage/v1/object/authenticated/" + RESUME_BUCKET + "/" + file.storage_path, config.url);
  url.searchParams.set("request", crypto.randomUUID());
  const result = await fetch(url, {
    cache: "no-store", redirect: "error",
    headers: { apikey: config.key, Authorization: "Bearer " + session.access_token },
  });
  if (!result.ok || (await lookup()).data?.storage_path !== file.storage_path) {
    await result.body?.cancel();
    return missing();
  }
  return new Response(result.body, { headers: {
    ...headers,
    "Content-Type": "application/octet-stream",
    "Content-Disposition": 'attachment; filename="' + file.original_name.replace(/[^\w.-]/g, "_") + '"',
  } });
}
