import Link from "next/link";
import { redirect } from "next/navigation";
import {
  isMarketplaceAdmin,
  requireMarketplaceUser,
} from "@/lib/marketplace-server";
import EvidenceUpload from "@/components/EvidenceUpload";
import { reviewAction } from "./actions";
export type Params = {
  searchParams: Promise<{ id?: string; error?: string; saved?: string }>;
};
export default function Page(props: Params) {
  return <Review {...props} admin={false} />;
}
export async function Review({
  searchParams,
  admin,
}: Params & { admin: boolean }) {
  const p = await searchParams;
  const { user, supabase: db } = await requireMarketplaceUser("/account");
  if (admin && !isMarketplaceAdmin(user.email)) redirect("/account");
  if (
    !admin &&
    !(
      await db
        .from("employers")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle()
    ).data
  )
    redirect("/account");
  const url = admin ? "/admin/verification" : "/verification";
  const { data: c } = p.id
    ? await db.from("vacancy_cases").select("*").eq("id", p.id).maybeSingle()
    : { data: null };
  if (c && !admin && c.owner_id !== user.id) redirect("/account");
  const edit = c && !admin && ["draft", "changes"].includes(c.stage);
  const reviewing = admin && c?.stage === "submitted" && user.id !== c.owner_id;
  const [
    { data: files },
    { data: cases },
    { data: events },
    { data: terms },
    { data: companies },
  ] = await Promise.all([
    db.from("vacancy_files").select("*").order("expiry"),
    c
      ? Promise.resolve({ data: [] })
      : db
          .from("vacancy_cases")
          .select("*")
          .order("updated_at", { ascending: false }),
    c
      ? db
          .from("verification_events")
          .select("*")
          .eq("case_id", c.id)
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    admin
      ? db
          .from("employer_terms")
          .select("*")
          .order("accepted_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    db.from("employers").select("user_id,company_name"),
  ]);
  const company = (id: string) =>
    companies?.find((x) => x.user_id === id)?.company_name || "Employer";
  const cid = <input type="hidden" name="cid" value={c?.id} />;
  const reason = (
    <textarea
      name="note"
      className="market-input"
      maxLength={1500}
      placeholder="Reason for rejection, changes or suspension (required for these decisions)"
    />
  );
  const action = (op: string, title: string) => (
    <button name="op" value={op} className="market-button">
      {title}
    </button>
  );
  return (
    <main className="market-surface px-4 py-10">
      <div className="mx-auto grid max-w-4xl gap-5 break-words">
        <Link className="market-link" href={admin ? "/admin" : "/account/jobs"}>
          ← {admin ? "Administration" : "Your listings"}
        </Link>
        <h1 className="text-3xl">
          {admin ? "Recruitment verification centre" : "Vacancy review"}
        </h1>
        {p.error && (
          <p role="alert" className="market-status market-status-error">
            {p.error}
          </p>
        )}
        {p.saved && <p role="status">Changes saved.</p>}
        {!c && !admin && (
          <Link className="market-link" href="/employers/post-job">
            Start a new draft →
          </Link>
        )}{" "}
        {!c ? (
          <>
            <p>
              Choose a submission to review its evidence, decisions and history.
            </p>
            {cases
              ?.filter((x) =>
                admin ? x.stage !== "draft" : x.owner_id === user.id,
              )
              .map((x) => (
                <Link
                  className="market-panel p-5"
                  key={x.id}
                  href={url + "?id=" + x.id}
                >
                  <strong>{x.payload.title || "Untitled draft"}</strong> ·{" "}
                  {company(x.owner_id)} · {x.stage} ·{" "}
                  {x.updated_at.slice(0, 10)}
                </Link>
              ))}
            {admin && (
              <>
                <h2 className="text-xl">Expiring within 30 days or expired</h2>
                {files
                  ?.filter(
                    (f) =>
                      f.expiry &&
                      Date.parse(f.expiry) <
                        new Date().getTime() + 30 * 86400000,
                  )
                  .map((f) => (
                    <Link
                      className="market-link"
                      key={f.id}
                      href={url + "?id=" + f.case_id}
                    >
                      {company(f.owner_id)} · {f.kind} · {f.expiry}
                    </Link>
                  ))}
                <h2 className="text-xl">Employer acknowledgements</h2>
                {terms?.map((t) => (
                  <p key={t.owner_id + t.version}>
                    {company(t.owner_id)} · {t.version} ·{" "}
                    {new Date(t.accepted_at).toUTCString()}
                  </p>
                ))}
              </>
            )}
          </>
        ) : (
          <>
            <Link href={url} className="market-link">
              All submissions
            </Link>
            <section className="market-panel grid gap-3 p-6">
              <p className="market-kicker">
                {company(c.owner_id)} · {c.stage}
              </p>
              <h2 className="text-2xl">
                {c.payload.title || "Untitled draft"}
              </h2>
              {c.note && (
                <p className="bg-amber-50 p-4">Reviewer feedback · {c.note}</p>
              )}
              {Object.entries(c.payload)
                .filter(
                  ([k, v]) =>
                    k !== "title" &&
                    !["checked", "note", "version", "file"].includes(k) &&
                    v != null &&
                    v !== "" &&
                    String(v) !== "",
                )
                .map(([k, v]) => (
                  <p className="whitespace-pre-line" key={k}>
                    <strong className="capitalize">
                      {k.replaceAll("_", " ")}
                    </strong>{" "}
                    · {String(v)}
                  </p>
                ))}
              {edit && (
                <Link
                  className="market-link"
                  href={"/employers/post-job?id=" + c.id}
                >
                  Edit vacancy details
                </Link>
              )}
              {c.stage === "approved" && (
                <Link className="market-link" href={"/jobs/vacancy-" + c.id}>
                  View listing
                </Link>
              )}
            </section>
            {edit && (
              <>
                <EvidenceUpload id={c.id} />
                {files
                  ?.filter(
                    (f) =>
                      f.owner_id === user.id &&
                      f.kind === "Company registration" &&
                      f.decision === "approved" &&
                      f.case_id !== c.id &&
                      (!f.expiry ||
                        f.expiry >= new Date().toISOString().slice(0, 10)),
                  )
                  .map((f) => (
                    <form key={f.id} action={reviewAction}>
                      {cid}
                      <input type="hidden" name="file" value={f.id} />
                      {action("reuse", "Reuse registration · " + f.filename)}
                    </form>
                  ))}
              </>
            )}
            <h2 className="text-2xl">Private evidence</h2>
            <p>
              Only your organisation’s account and authorised reviewers can
              access these files. To replace a file, remove it and attach the
              new version. Download Word documents to review them.
            </p>
            {files
              ?.filter((f) => f.case_id === c.id)
              .map((f) => (
                <section className="market-panel grid gap-3 p-5" key={f.id}>
                  <strong>
                    {f.kind} · {f.decision}
                  </strong>
                  <p>
                    {f.filename} ·{" "}
                    {f.expiry ? "Expires " + f.expiry : "No expiry recorded"}
                  </p>
                  {f.note && <p>{f.note}</p>}
                  <div className="flex gap-5">
                    {!f.path.endsWith(".docx") && (
                      <a
                        className="market-link"
                        target="_blank"
                        rel="noreferrer"
                        href={"/verification/file?id=" + f.id}
                      >
                        Preview
                      </a>
                    )}
                    <a
                      className="market-link"
                      href={"/verification/file?download=1&id=" + f.id}
                    >
                      Download
                    </a>
                  </div>
                  <form className="grid gap-3" action={reviewAction}>
                    {cid}
                    <input type="hidden" name="file" value={f.id} />
                    {edit && (
                      <>
                        <input type="hidden" name="path" value={f.path} />
                        {action("remove", "Remove file")}
                      </>
                    )}
                    {reviewing && (
                      <>
                        {reason}
                        {action("approve_file", "Approve document")}
                        {action("reject_file", "Reject document")}
                      </>
                    )}
                  </form>
                </section>
              ))}
            <form className="grid gap-4" action={reviewAction}>
              {cid}
              {edit && (
                <>
                  <label>
                    <input required type="checkbox" name="confirm" /> I am
                    authorised to recruit for this employer. The vacancy and
                    supporting evidence are accurate and comply with the
                    employer requirements.
                  </label>
                  {action("submit", "Submit for verification")}
                </>
              )}
              {reviewing && (
                <>
                  {reason}
                  <label>
                    <input type="checkbox" name="checked" /> I verified the
                    employer, vacancy terms and all approvals applicable to this
                    recruitment route and stage.
                  </label>
                  {action("approve", "Approve and publish")}
                  {action("changes", "Request corrections")}
                  {action("rejected", "Reject vacancy")}
                </>
              )}
              {admin && c.stage === "approved" && (
                <>
                  {reason}
                  {action("suspend", "Suspend vacancy")}
                </>
              )}
            </form>
            {admin && user.id === c.owner_id && (
              <p>
                Independent review required. You cannot review your own
                submission.
              </p>
            )}
            <h2 className="text-xl">Review history</h2>
            {events
              ?.filter((e) => e.case_id === c.id)
              .map((e) => (
                <p key={e.id}>
                  {new Date(e.created_at).toUTCString()} ·{" "}
                  {e.action.replaceAll("_", " ")} · {e.note}
                </p>
              ))}
          </>
        )}
      </div>
    </main>
  );
}
