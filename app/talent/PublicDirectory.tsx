import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Card = {
  candidate_code: string;
  experience_years: number;
  labels: string[];
};
export default async function PublicDirectory({
  q,
  years,
  signedIn,
  employer,
}: {
  q: string;
  years: number;
  signedIn: boolean;
  employer: boolean;
}) {
  const db = await createClient();
  const { data, error } = await db.rpc("browse_worker_previews");
  const cards = ((data || []) as Card[]).filter(
    (c) =>
      c.experience_years >= years &&
      [c.candidate_code, ...c.labels]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <main className="market-surface min-h-[65vh] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <p className="market-kicker">Worker directory</p>
        <h1 className="my-4 text-4xl text-[#0b1f3a]">Browse workers</h1>
        <p className="market-muted">
          Search self-reported skills without an account. Introductions require
          a verified employer, an open vacancy and worker consent.
        </p>
        {employer && (
          <Link className="market-link" href="/account/profile">
            Complete your company profile for verification
          </Link>
        )}
        <form className="market-panel my-6 grid gap-4 p-5 sm:grid-cols-[1fr_auto_auto]">
          <label className="market-label">
            Trade, skill, language or code
            <input
              className="market-input"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="Try welding or English"
            />
          </label>
          <label className="market-label">
            Minimum experience
            <select className="market-input" name="years" defaultValue={years}>
              {[0, 1, 2, 3, 5, 10].map((n) => (
                <option key={n} value={n}>
                  {n ? n + "+ years" : "Any experience"}
                </option>
              ))}
            </select>
          </label>
          <button className="market-button self-end">Find workers</button>
        </form>
        <div className="grid gap-4 md:grid-cols-2">
          {cards.map((c) => (
            <article className="market-panel p-6" key={c.candidate_code}>
              <p className="market-kicker">
                {c.candidate_code} · {c.experience_years} years
              </p>
              <h2 className="my-3 text-2xl">{c.labels[0] || "Worker"}</h2>
              <p className="mb-5">{c.labels.slice(1).join(" · ")}</p>
              <Link
                className="market-button"
                href={
                  signedIn
                    ? "/account/profile"
                    : "/account/register?type=employer&candidate="+c.candidate_code
                }
              >
                Request introduction
              </Link>
              {!signedIn && (
                <Link
                  className="market-link mt-3 block"
                  href={
                    "/account/login?next=" +
                    encodeURIComponent("/talent?q=" + c.candidate_code)
                  }
                >
                  Sign in as an employer
                </Link>
              )}
              <p className="mt-3 text-sm">
                After approval, search for {c.candidate_code} to choose a
                vacancy.
              </p>
            </article>
          ))}
        </div>
        {!cards.length && (
          <p className="market-panel p-6">
            {error
              ? "Directory temporarily unavailable. Please try again shortly."
              : q || years
                ? "No matching public profiles. Try a broader search."
                : "No workers have opted into public previews yet."}
          </p>
        )}
        <Link href="/portfolio" className="market-link mt-6 inline-block">
          Create my portfolio →
        </Link>
      </div>
    </main>
  );
}
