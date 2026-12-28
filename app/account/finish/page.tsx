import { redirect } from "next/navigation";
import Link from "next/link";
import { requireMarketplaceUser } from "@/lib/marketplace-server";
import { safeNextPath } from "@/lib/marketplace";
import { finishGoogle, logoutAction } from "@/app/marketplace/actions";
import WorkerLanguage from "@/components/WorkerLanguage";
import { workerBangla } from "@/lib/worker-language";

export default async function Finish({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const employer = params.type === "employer";
  const bn = !employer && (await workerBangla(params.lang));
  const { user, supabase } = await requireMarketplaceUser("/account/finish");
  const [worker, company] = await Promise.all(
    ["worker_profiles", "employers"].map((t) =>
      supabase.from(t).select("user_id").eq("user_id", user.id).maybeSingle(),
    ),
  );
  if (worker.data || company.data)
    redirect(next.startsWith("/account/finish") ? "/account" : next);
  const other = new URLSearchParams({
    type: employer ? "worker" : "employer",
    next: "/account",
  });
  return (
    <section
      lang={bn ? "bn" : "en"}
      className="market-panel mx-auto my-12 max-w-lg p-7"
    >
      {!employer && <WorkerLanguage bangla={bn} />}
      <h1 className="text-3xl">
        {employer
          ? "Create employer account"
          : bn
            ? "কর্মী অ্যাকাউন্ট খুলুন"
            : "Create worker account"}
      </h1>
      <p className="my-3 break-all">{user.email}</p>
      <Link className="market-link" href={"/account/finish?" + other}>
        {employer ? "I’m a worker" : bn ? "আমি নিয়োগকর্তা" : "I’m an employer"}
      </Link>
      {params.error && (
        <p role="alert">
          {bn
            ? "তথ্য যাচাই করে আবার চেষ্টা করুন।"
            : "Check your details and try again."}
        </p>
      )}
      <form className="my-5 grid gap-4" action={finishGoogle}>
        <input type="hidden" name="lang" value={bn ? "bn" : "en"} />
        <input
          type="hidden"
          name="type"
          value={employer ? "employer" : "worker"}
        />
        <input type="hidden" name="next" value={next} />
        <label className="market-label">
          {employer ? "Company name" : bn ? "পুরো নাম" : "Full name"}
          <input
            className="market-input"
            name="display_name"
            required
            minLength={employer ? 2 : 1}
            maxLength={160}
            defaultValue={
              employer
                ? ""
                : user.user_metadata?.full_name ||
                  user.user_metadata?.name ||
                  ""
            }
          />
        </label>
        {employer && (
          <label className="market-label">
            Business country
            <input
              required
              minLength={2}
              maxLength={80}
              name="country"
              className="market-input"
            />
          </label>
        )}
        <label>
          <input type="checkbox" name="privacy" required />{" "}
          {bn ? "আমি সম্মত আছি —" : "I accept the"}{" "}
          <Link
            className="market-link"
            target="_blank"
            href={bn ? "/marketplace-privacy?lang=bn" : "/marketplace-privacy"}
          >
            {bn ? "গোপনীয়তার নোটিশ" : "privacy notice"}
          </Link>
        </label>
        <button className="market-button">
          {bn ? "চালিয়ে যান" : "Continue"}
        </button>
      </form>
      <form action={logoutAction}>
        <button className="market-link">{bn ? "সাইন আউট" : "Sign out"}</button>
      </form>
    </section>
  );
}
