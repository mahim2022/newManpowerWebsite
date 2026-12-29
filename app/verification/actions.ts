"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireMarketplaceUser } from "@/lib/marketplace-server";
import { splitList } from "@/lib/marketplace";
export async function reviewAction(form: FormData) {
  const { supabase } = await requireMarketplaceUser("/account/jobs");
  const get = (k: string) => String(form.get(k) || "").trim();
  const op = get("op"),
    id = get("cid") || null;
  const admin = [
    "changes",
    "rejected",
    "approve",
    "approve_file",
    "reject_file",
    "suspend",
  ].includes(op);
  const back = admin
    ? "/admin/verification"
    : op === "accept"
      ? "/account"
      : op === "draft"
        ? "/employers/post-job"
        : "/verification";
  const args: Record<string, unknown> = {
    note: get("note"),
    file: get("file"),
    version: get("version"),
    checked: get("checked"),
  };
  if (op === "draft") {
    for (const field of "title employer_name country category location employment_type positions salary_min salary_max salary_currency salary_period description requirements accommodation application_instructions".split(
      " ",
    ))
      args[field] = get(field);
  }
  if (op === "submit") {
    const { data } = await supabase
      .from("vacancy_cases")
      .select("payload")
      .eq("id", id)
      .single();
    if (!data || !get("confirm")) redirect("/account/jobs");
    const d = data.payload;
    if(!Number.isInteger(Number(d.positions||1))||Number(d.positions||1)<1||Number(d.positions||1)>500||[d.salary_min,d.salary_max].some(x=>x&&(Number(x)<0||!Number.isFinite(Number(x)))))redirect("/employers/post-job?id="+id+"&error=Check+positions+and+salary");
    if (
      (d.salary_min || d.salary_max) &&
      !/^[A-Za-z]{3}$/.test(d.salary_currency)
    )
      redirect("/employers/post-job?id=" + id + "&error=Check+salary+currency");
    if (
      d.salary_min &&
      d.salary_max &&
      Number(d.salary_min) > Number(d.salary_max)
    )
      redirect("/employers/post-job?id=" + id + "&error=Check+salary+range");
    for(const key of Object.keys(args)) delete args[key];
    Object.assign(args, d, {
      positions: Number(d.positions || 1),
      salary_min: d.salary_min || null,
      salary_max: d.salary_max || null,
      salary_currency: (d.salary_currency || "USD").toUpperCase(),
      requirements: Array.isArray(d.requirements)?d.requirements:splitList(d.requirements || "", 20),
    });
  }
  const { data, error } = await supabase.rpc("review_vacancy", {
    op,
    cid: id,
    args,
  });
  if (error)
    redirect(
      back +
        "?" +
        (id ? "id=" + encodeURIComponent(id) + "&" : "") +
        "error=" +
        encodeURIComponent(
          error.code === "P0001"
            ? error.message
            : "Unable to save. Check the vacancy details and try again.",
        ),
    );
  if (op === "remove") {
    const path = get("path");
    if (path)
      await supabase.storage.from("recruitment-evidence").remove([path]);
  }
  revalidatePath("/jobs");
  revalidatePath("/account/jobs");
  revalidatePath("/admin/verification");
  revalidatePath("/sitemap.xml");
  redirect(
    op === "accept"
      ? (get("candidate")?"/talent?q="+encodeURIComponent(get("candidate")):"/account")
      : (admin ? "/admin/verification" : "/verification") +
          "?id=" +
          data +
          "&saved=1",
  );
}
