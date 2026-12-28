"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { workerLabel, roles, skills, languages } from "@/lib/portfolio";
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
  google,
  bangla,
  email,
  version,
  existing,
  review,
  published,
}: {
  google: React.ReactNode;
  bangla: boolean;
  email?: string;
  version?: string;
  existing: boolean;
  review: boolean;
  published?: string;
}) {
  const label = (x: string) => workerLabel(x, bangla);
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
        <p>
          {bangla ? "প্রোফাইল প্রকাশিত হয়েছে ·" : "Portfolio published ·"}{" "}
          {published}
        </p>
        <Link className="market-link" href="/account/profile">
          {bangla
            ? "প্রোফাইল ও কারা দেখতে পাবেন তা বদলান"
            : "Edit profile and visibility"}
        </Link>
      </>
    );
  if (!ready) return <p>{bangla ? "খসড়া খোলা হচ্ছে…" : "Loading draft…"}</p>;
  const groups = [
    ["skills", bangla ? "দক্ষতা" : "Skills", skills],
    ["desired", bangla ? "কী কাজ করতে চান?" : "Preferred jobs", roles],
    ["languages", bangla ? "কোন ভাষাগুলো জানেন?" : "Languages", languages],
  ] as const;
  return (
    <div className="grid gap-5 text-[#243950]">
      <p className="text-sm">
        {failed
          ? bangla
            ? "এই ব্রাউজারে খসড়া রাখা যাচ্ছে না। ইমেইল যাচাইয়ের আগে স্টোরেজ চালু করুন।"
            : "Browser storage unavailable. Enable it before email verification."
          : bangla
            ? "খসড়া এই ডিভাইসে ৭ দিন পর্যন্ত থাকবে। অন্যের ডিভাইস হলে কাজ শেষে খসড়া মুছুন।"
            : "Draft saved on this device for up to 7 days. Clear it on shared devices."}{" "}
        <button
          className="market-link"
          onClick={() => {
            change(blank);
            setPreview(false);
          }}
        >
          {bangla ? "খসড়া মুছুন" : "Clear draft"}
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
            <fieldset className="sm:col-span-2">
              <legend className="mb-3 font-semibold">
                {bangla ? "আপনি কী কাজ করেন?" : "What work do you do?"}
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {roles.map((role, i) => (
                  <label
                    key={role}
                    className="flex min-h-14 cursor-pointer items-center gap-2 rounded-xl border p-2 text-sm has-checked:border-[#365b4c] has-checked:bg-[#e1f1e7] focus-within:ring-2"
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      required
                      name="trade"
                      value={role}
                      checked={draft.role === role}
                      onChange={() => change({ ...draft, role })}
                    />
                    <span aria-hidden className="text-xl">
                      {
                        "🥽 ⚡ 🚰 🧱 🔨 🖌️ 🚚 🧹 🍳 🤝 🔧 ⚙️ 🏭 🌾 📦 🏗️ 🧵 🛎️ 🛡️ 🧰 🛠️ ➕".split(
                          " ",
                        )[i]
                      }
                    </span>
                    {label(role)}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="market-label">
              {bangla ? "কত বছরের অভিজ্ঞতা আছে? (০–৬০)" : "Years of experience"}
              <input
                className="market-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9]|[0-5][0-9]|60"
                maxLength={2}
                required
                value={draft.years}
                onChange={(e) =>
                  change({
                    ...draft,
                    years: e.target.value.replace(/[০-৯]/g, (d) =>
                      String(d.charCodeAt(0) - 2534),
                    ),
                  })
                }
              />
            </label>
          </div>
          {groups.map(([field, title, choices]) => (
            <fieldset key={field}>
              <legend className="mb-3 font-semibold">
                {title}
                {field === "skills"
                  ? bangla
                    ? " · অন্তত একটি বেছে নিন"
                    : " · Choose at least one"
                  : ""}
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
                      {label(x)}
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
            {bangla ? "প্রোফাইল দেখে নিন" : "Preview portfolio"}
          </button>
        </form>
      ) : (
        <>
          <article className="rounded-xl bg-[#eef4f2] p-6">
            <p className="market-kicker">
              {bangla ? "আপনার প্রোফাইল" : "Portfolio preview"}
            </p>
            <h2 className="my-3 text-3xl">
              {label(draft.role)} ·{" "}
              {bangla
                ? Number(draft.years).toLocaleString("bn-BD")
                : draft.years}{" "}
              {bangla ? "বছর" : "years"}
            </h2>
            {groups.map(([field, title]) => (
              <p key={field} className="mb-2">
                <strong>{title}</strong>{" "}
                {draft[field].map(label).join(", ") || "—"}
              </p>
            ))}
            <button
              className="market-link mt-3"
              onClick={() => setPreview(false)}
            >
              {bangla ? "খসড়া বদলান" : "Edit draft"}
            </button>
            {bangla && (
              <p className="mt-4 text-sm">
                নিয়োগকর্তারা আপনার বাছাই করা তথ্য ইংরেজিতে দেখবেন।
              </p>
            )}
          </article>
          {version ? (
            <form action={publishPortfolio} className="grid gap-4">
              <p>
                {bangla ? "এই অ্যাকাউন্ট থেকে প্রকাশ করছেন" : "Publishing as"}{" "}
                {email}
              </p>
              {existing && (
                <label>
                  <input required type="checkbox" />{" "}
                  {bangla
                    ? "আমার আগের পেশা, অভিজ্ঞতা, দক্ষতা, পছন্দের কাজ, ভাষা ও প্রোফাইল দেখানোর সেটিংস বদলে দিন।"
                    : "Replace my existing trade, experience, skills, preferred jobs, languages and directory settings."}{" "}
                  <Link href="/account/profile" className="market-link">
                    {bangla ? "বর্তমান প্রোফাইল দেখুন" : "Review current profile"}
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
                <input type="checkbox" required name="consent" />{" "}
                {bangla
                  ? "অনুমোদিত নিয়োগকর্তারা আমার দক্ষতা, আগের কাজের বিবরণ ও পছন্দের গন্তব্য দেখতে পারবেন। প্রোফাইল সেটিংস থেকে এই সম্মতি ফিরিয়ে নিতে পারব।"
                  : "Show my skills profile, including any existing summary and destinations, to approved employers. I can withdraw in profile settings."}
              </label>
              <label>
                <input type="checkbox" name="public" />{" "}
                {bangla
                  ? "সবাই আমার প্রার্থী কোড, অভিজ্ঞতার বছর ও উপরের তথ্য ইংরেজিতে দেখতে পারবেন। টিক না দিলে প্রোফাইল সবার জন্য উন্মুক্ত হবে না।"
                  : "Also let anyone see my candidate code, years and the labels above. Leaving this unchecked keeps my preview off the public directory."}
              </label>
              <button className="market-button">
                {bangla ? "প্রোফাইল প্রকাশ করুন" : "Publish portfolio"}
              </button>
            </form>
          ) : (
            <>
              {google}
              <form action={emailAccess} className="grid gap-4">
                <h2 className="text-2xl">
                  {bangla
                    ? "প্রকাশ করতে ইমেইল যাচাই করুন"
                    : "Verify your email to publish"}
                </h2>
                <p>
                  {bangla
                    ? "নতুন কর্মী অ্যাকাউন্ট তৈরি হবে অথবা আগের অ্যাকাউন্টে সাইন ইন হবে। এই ব্রাউজারে ইমেইলের লিংক খুলে কারা প্রোফাইল দেখতে পারবেন তা ঠিক করুন।"
                    : "We’ll create a worker account or sign you in. Open the link in this browser, then confirm visibility."}
                </p>
                <input type="hidden" name="portfolio" value="yes" />
                <label className="market-label">
                  {bangla ? "পুরো নাম · গোপন থাকবে" : "Full name · private"}
                  <input
                    className="market-input"
                    name="full_name"
                    required
                    minLength={2}
                    autoComplete="name"
                  />
                </label>
                <label className="market-label">
                  {bangla ? "ইমেইল · গোপন থাকবে" : "Email · private"}
                  <input
                    className="market-input"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                  />
                </label>
                <label>
                  <input required type="checkbox" name="privacy" />{" "}
                  {bangla ? "আমি সম্মত আছি —" : "I accept the"}{" "}
                  <Link
                    className="market-link"
                    href={
                      bangla
                        ? "/marketplace-privacy?lang=bn"
                        : "/marketplace-privacy"
                    }
                    target="_blank"
                  >
                    {bangla ? "গোপনীয়তার নোটিশ" : "privacy notice"}
                  </Link>
                  .
                </label>
                <button disabled={failed} className="market-button">
                  {bangla
                    ? "ইমেইলে সাইন ইনের লিংক পাঠান"
                    : "Email me a sign-in link"}
                </button>
                <Link
                  className="market-link"
                  href={
                    "/account/login?next=/portfolio&lang=" +
                    (bangla ? "bn" : "en")
                  }
                >
                  {bangla
                    ? "পাসওয়ার্ড দিয়ে সাইন ইন করুন"
                    : "Sign in with password"}
                </Link>
              </form>
            </>
          )}
        </>
      )}
    </div>
  );
}
