import GoogleAccess from "@/components/GoogleAccess";
import { workerBangla, workerMessage } from "@/lib/worker-language";
import WorkerLanguage from "@/components/WorkerLanguage";
import { createClient } from "@/lib/supabase/server";
import Builder from "./Builder";
import Link from "next/link";

export default async function Portfolio({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const bangla = await workerBangla(params.lang);
  const db = await createClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  const profile = user
    ? (
        await db
          .from("worker_profiles")
          .select(
            "candidate_code,updated_at,current_role_title,skills,discoverable,public_preview_at",
          )
          .eq("user_id", user.id)
          .maybeSingle()
      ).data
    : null;
  return (
    <main lang={bangla ? "bn" : "en"} className="market-surface px-4 py-12">
      <section className="market-panel mx-auto max-w-3xl p-6 sm:p-10">
        <WorkerLanguage bangla={bangla} />
        <p className="market-kicker">
          {bangla ? "কর্মীর প্রোফাইল" : "Worker portfolio"}
        </p>
        <h1 className="my-4 text-4xl text-[#0b1f3a]">
          {bangla
            ? "আপনি কী কাজ পারেন, নিয়োগকর্তাকে জানান"
            : "Show employers what you can do"}
        </h1>
        {params.error && (
          <p role="alert">{workerMessage(params.error, bangla)}</p>
        )}
        {params.sent && (
          <p role="status" className="market-status my-5">
            {bangla
              ? "ইমেইল দেখুন। প্রোফাইল প্রকাশ করতে এই ব্রাউজারেই সর্বশেষ লিংকটি খুলুন।"
              : "Check your email. Open the latest link in this browser to finish publishing."}
          </p>
        )}
        {user && !profile ? (
          <p>
            {bangla
              ? "প্রোফাইল প্রকাশ করতে কর্মী অ্যাকাউন্ট দিয়ে সাইন ইন করুন।"
              : "Use a worker account to publish."}{" "}
            <Link className="market-link" href="/account">
              {bangla ? "অ্যাকাউন্ট দেখুন" : "Manage account"}
            </Link>
          </p>
        ) : (
          <Builder
            google={
              !user ? (
                <GoogleAccess bangla={bangla} next="/portfolio?review=1" />
              ) : null
            }
            bangla={bangla}
            email={user?.email}
            version={profile?.updated_at}
            existing={Boolean(
              profile?.current_role_title ||
              profile?.skills?.length ||
              profile?.discoverable,
            )}
            review={!!params.review || !!params.sent}
            published={
              profile?.discoverable &&
              params.published === profile.candidate_code
                ? profile.candidate_code
                : null
            }
          />
        )}
      </section>
    </main>
  );
}
