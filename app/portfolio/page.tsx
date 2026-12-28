import { createClient } from "@/lib/supabase/server";
import Builder from "./Builder";
import Link from "next/link";

export default async function Portfolio({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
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
    <main className="market-surface px-4 py-12">
      <section className="market-panel mx-auto max-w-3xl p-6 sm:p-10">
        <p className="market-kicker">Worker portfolio</p>
        <h1 className="my-4 text-4xl text-[#0b1f3a]">
          Show employers what you can do
        </h1>
        {params.error && <p role="alert">{params.error}</p>}
        {params.sent && (
          <p role="status" className="market-status my-5">
            Check your email. Open the latest link in this browser to finish
            publishing.
          </p>
        )}
        {user && !profile ? (
          <p>
            Use a worker account to publish.{" "}
            <Link className="market-link" href="/account">
              Manage account
            </Link>
          </p>
        ) : (
          <Builder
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
