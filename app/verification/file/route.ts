import { requireMarketplaceUser } from "@/lib/marketplace-server";
export async function GET(request: Request) {
  const { supabase } = await requireMarketplaceUser("/account");
  const p = new URL(request.url).searchParams;
  const { data: file } = await supabase
    .from("vacancy_files")
    .select("path,filename")
    .eq("id", p.get("id"))
    .maybeSingle();
  if (!file) return new Response("Unavailable", { status: 404 });
  const { data } = await supabase.storage
    .from("recruitment-evidence")
    .download(file.path);
  if (!data) return new Response("Unavailable", { status: 404 });
  const preview =
    !p.has("download") &&
    ["application/pdf", "image/png", "image/jpeg"].includes(data.type);
  return new Response(data, {
    headers: {
      "Content-Type": data.type,
      "Cache-Control": "private,no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox; default-src 'none'; img-src 'self' data:",
      "Content-Disposition":
        (preview ? "inline" : "attachment") +
        "; filename*=UTF-8''" +
        encodeURIComponent(file.filename),
    },
  });
}
