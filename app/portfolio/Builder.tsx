"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { roles, skills, languages } from "@/lib/portfolio";
import { emailAccess, publishPortfolio } from "@/app/marketplace/actions";

const key = "bls-portfolio-v1";
const blank = {
  role: "",
  years: "0",
  skills: [] as string[],
  languages: [] as string[],
  desired: [] as string[],
};
export default function Builder({
  email,
  version,
  existing,
  review,
  published,
}: {
  email?: string;
  version?: string;
  existing: boolean;
  review: boolean;
  published?: string;
}) {
  const [draft, setDraft] = useState(blank);
  const [preview, setPreview] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (published) localStorage.removeItem(key);
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (
          saved &&
          Date.now() - saved.time < 7 * 86400000 &&
          typeof saved.role === "string" &&
          [saved.skills, saved.languages, saved.desired].every(Array.isArray)
        ) {
          setDraft({
            role: saved.role,
            years: String(saved.years),
            skills: skills.filter((v) => saved.skills.includes(v)),
            desired: roles.filter((v) => saved.desired.includes(v)),
            languages: languages.filter((v) => saved.languages.includes(v)),
          });
          setPreview(review && !!saved.role && saved.skills.length > 0);
        } else localStorage.removeItem(key);
      } catch {
        setFailed(true);
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [review, published]);
  function change(next: typeof blank) {
    setDraft(next);
    try {
      if (next === blank) localStorage.removeItem(key);
      else
        localStorage.setItem(
          key,
          JSON.stringify({ ...next, time: Date.now() }),
        );
    } catch {
      setFailed(true);
    }
  }
  if (published)
    return (
      <>
        <p>Portfolio published · {published}</p>
        <Link className="market-link" href="/account/profile">
          Edit profile and visibility
        </Link>
      </>
    );
  if (!ready) return <p>Loading draft…</p>;
  const groups = [
    ["skills", "Skills", skills],
    ["desired", "Preferred jobs", roles],
    ["languages", "Languages", languages],
  ] as const;
  return (
    <div className="grid gap-5 text-[#243950]">
      <p className="text-sm">
        {failed
          ? "Browser storage unavailable. Enable it before email verification."
          : "Draft saved on this device for up to 7 days. Clear it on shared devices."}{" "}
        <button
          className="market-link"
          onClick={() => {
            change(blank);
            setPreview(false);
          }}
        >
          Clear draft
        </button>
      </p>
      {!preview ? (
        <form
          className="grid gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            setPreview(true);
            window.scrollTo(0, 0);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="market-label">
              Main trade
              <select
                required
                className="market-input"
                value={draft.role}
                onChange={(e) => change({ ...draft, role: e.target.value })}
              >
                <option value="">Choose your trade</option>
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="market-label">
              Years of experience
              <input
                className="market-input"
                type="number"
                min="0"
                max="60"
                required
                value={draft.years}
                onChange={(e) => change({ ...draft, years: e.target.value })}
              />
            </label>
          </div>
          {groups.map(([field, title, choices]) => (
            <fieldset key={field}>
              <legend className="mb-3 font-semibold">
                {title}
                {field === "skills" ? " · Choose at least one" : ""}
              </legend>
              <div className="flex flex-wrap gap-2">
                {choices.map((x) => {
                  const on = draft[field].includes(x);
                  return (
                    <button
                      type="button"
                      key={x}
                      aria-pressed={on}
                      className={
                        "rounded-full border px-3 py-2 text-sm " +
                        (on ? "bg-[#0b1f3a] text-white" : "bg-white")
                      }
                      onClick={() =>
                        change({
                          ...draft,
                          [field]: on
                            ? draft[field].filter((v) => v !== x)
                            : [...draft[field], x],
                        })
                      }
                    >
                      {x}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <button
            disabled={!draft.skills.length}
            className="market-button disabled:opacity-50"
          >
            Preview portfolio
          </button>
        </form>
      ) : (
        <>
          <article className="rounded-xl bg-[#eef4f2] p-6">
            <p className="market-kicker">Portfolio preview</p>
            <h2 className="my-3 text-3xl">
              {draft.role} · {draft.years} years
            </h2>
            {groups.map(([field, title]) => (
              <p key={field} className="mb-2">
                <strong>{title}</strong> {draft[field].join(", ") || "—"}
              </p>
            ))}
            <button
              className="market-link mt-3"
              onClick={() => setPreview(false)}
            >
              Edit draft
            </button>
          </article>
          {version ? (
            <form action={publishPortfolio} className="grid gap-4">
              <p>Publishing as {email}</p>
              {existing && (
                <label>
                  <input required type="checkbox" /> Replace my existing trade,
                  experience, skills, preferred jobs, languages and directory
                  settings.{" "}
                  <Link href="/account/profile" className="market-link">
                    Review current profile
                  </Link>
                </label>
              )}
              {Object.entries({ ...draft, version })
                .filter(([k]) => k !== "time")
                .map(([k, v]) =>
                  [v]
                    .flat()
                    .map((x) => (
                      <input type="hidden" key={k + x} name={k} value={x} />
                    )),
                )}
              <label>
                <input type="checkbox" required name="consent" /> Show my skills
                profile, including any existing summary and destinations, to
                approved employers. I can withdraw in profile settings.
              </label>
              <label>
                <input type="checkbox" name="public" /> Also let anyone see my
                candidate code, years and the labels above. Leaving this
                unchecked keeps my preview off the public directory.
              </label>
              <button className="market-button">Publish portfolio</button>
            </form>
          ) : (
            <form action={emailAccess} className="grid gap-4">
              <h2 className="text-2xl">Verify your email to publish</h2>
              <p>
                We’ll create a worker account or sign you in. Open the link in
                this browser, then confirm visibility.
              </p>
              <input type="hidden" name="portfolio" value="yes" />
              <label className="market-label">
                Full name · private
                <input
                  className="market-input"
                  name="full_name"
                  required
                  minLength={2}
                  autoComplete="name"
                />
              </label>
              <label className="market-label">
                Email · private
                <input
                  className="market-input"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                />
              </label>
              <label>
                <input required type="checkbox" name="privacy" /> I accept the{" "}
                <Link
                  className="market-link"
                  href="/marketplace-privacy"
                  target="_blank"
                >
                  privacy notice
                </Link>
                .
              </label>
              <button disabled={failed} className="market-button">
                Email me a sign-in link
              </button>
              <Link
                className="market-link"
                href="/account/login?next=/portfolio"
              >
                Sign in with password
              </Link>
            </form>
          )}
        </>
      )}
    </div>
  );
}
