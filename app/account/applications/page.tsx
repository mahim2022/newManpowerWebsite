import WorkerLanguage from "@/components/WorkerLanguage";
import { workerBangla, workerMessage } from "@/lib/worker-language";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { humanDate } from "@/lib/marketplace";
import { requireMarketplaceUser } from "@/lib/marketplace-server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "My Job Applications",
  robots: { index: false, follow: false },
};

export default async function CandidateApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; applied?: string; error?: string }>;
}) {
  if (!isSupabaseConfigured()) redirect("/account/login?setup=1");
  const params = await searchParams;
  const { supabase, user } = await requireMarketplaceUser(
    "/account/applications",
  );
  const { data: worker } = await supabase
    .from("worker_profiles")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!worker) redirect("/account");
  const { data: applications } = await supabase
    .from("applications")
    .select("id,job_id,status,cover_note,created_at")
    .eq("candidate_id", user.id)
    .order("created_at", { ascending: false });
  const jobIds = [
    ...new Set((applications ?? []).map((application) => application.job_id)),
  ];
  const { data: jobs } = jobIds.length
    ? await supabase
        .from("jobs")
        .select("id,slug,title,location,country,status,expires_at")
        .in("id", jobIds)
    : { data: [] };
  const jobsById = new Map((jobs ?? []).map((job) => [job.id, job]));

  const workerMode = true;
  const bn = workerMode && (await workerBangla(params.lang));
  const status = (x: string) =>
    bn
      ? (
          {
            new: "নতুন",
            shortlisted: "প্রাথমিকভাবে নির্বাচিত",
            interview: "সাক্ষাৎকার",
            selected: "নির্বাচিত",
            not_selected: "নির্বাচিত হননি",
            withdrawn: "প্রত্যাহার করা হয়েছে",
            "Awaiting team action": "দলের পদক্ষেপের অপেক্ষায়",
            "Worker declined": "কর্মী রাজি নন",
            "awaiting worker": "উত্তরের অপেক্ষায়",
            connecting: "যোগাযোগ চলছে",
            closed: "বন্ধ",
            complete: "সম্পন্ন",
            declined: "প্রত্যাখ্যাত",
          } as Record<string, string>
        )[x] || x
      : x.replaceAll("_", " ");
  return (
    <div
      lang={bn ? "bn" : "en"}
      className="market-surface min-h-[60vh] px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-5xl">
        {workerMode && <WorkerLanguage bangla={bn} />}
        <p className="market-kicker">
          {bn ? "কর্মীর অ্যাকাউন্ট" : "Worker workspace"}
        </p>
        <h1 className="mt-2 text-4xl text-[#0b1f3a]">
          {bn ? "আপনার আবেদন" : "Your applications"}
        </h1>
        <p className="market-muted mt-3 leading-7">
          {bn
            ? "আবেদনের অগ্রগতি দেখুন। নিয়োগকর্তা আপনার দক্ষতা ও আবেদনের বার্তা দেখবেন। ফোন নম্বর ও সিভি গোপন থাকবে। আপনার সম্মতিতে আমাদের দল পরিচয় করিয়ে দেবে।"
            : "Review the latest stage of each application. Employers see your role profile and application note, while your phone number and CV remain private. Our team arranges introductions with your consent."}
        </p>
        <p className="market-status market-status-warning mt-4">
          {bn
            ? "চাকরি পেতে অগ্রিম টাকা দেবেন না। সন্দেহজনক অনুরোধ জানাতে বিজ্ঞাপনের রিপোর্ট বোতাম ব্যবহার করুন।"
            : "Never pay in advance for a job. Use the report button on the vacancy to report suspicious requests."}
        </p>
        {params.applied ? (
          <p className="market-status mt-5">
            {bn
              ? "আপনার আবেদন জমা হয়েছে।"
              : "Your application has been submitted."}
          </p>
        ) : null}
        {params.error ? (
          <p className="market-status market-status-error mt-5" role="alert">
            {workerMessage(params.error, bn)}
          </p>
        ) : null}
        {applications?.length ? (
          <div className="mt-6 grid gap-4">
            {applications.map((application) => {
              const job = jobsById.get(application.job_id);
              return (
                <article
                  key={application.id}
                  className="market-panel flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div>
                    <span className="rounded-full bg-[#f0ecdf] px-3 py-1 text-xs font-semibold capitalize text-[#66552d]">
                      {status(application.status)}
                    </span>
                    <h2 className="mt-3 text-2xl text-[#0b1f3a]">
                      {job ? (
                        <Link
                          className="hover:text-[#876a32]"
                          href={(bn ? "/bn/jobs/" : "/jobs/") + job.slug}
                        >
                          {job.title}
                        </Link>
                      ) : bn ? (
                        "বিজ্ঞাপনটি আর নেই"
                      ) : (
                        "Vacancy no longer available"
                      )}
                    </h2>
                    <p className="market-muted mt-1 text-sm">
                      {job?.location
                        ? job.location +
                          (job.country ? ", " + job.country : "") +
                          " · "
                        : ""}
                      {bn ? "আবেদনের তারিখ" : "Applied"}{" "}
                      {(bn
                        ? (d: string) => new Date(d).toLocaleDateString("bn-BD")
                        : humanDate)(application.created_at)}
                    </p>
                    {application.cover_note ? (
                      <p className="market-muted mt-2 max-w-2xl text-sm leading-6">
                        {application.cover_note}
                      </p>
                    ) : null}
                  </div>
                  {job?.status === "open" ? (
                    <Link
                      className="market-link inline-flex min-h-10 shrink-0 items-center text-sm"
                      href={(bn ? "/bn/jobs/" : "/jobs/") + job.slug}
                    >
                      {bn ? "চাকরির বিজ্ঞাপন দেখুন →" : "View vacancy →"}
                    </Link>
                  ) : (
                    <span className="text-xs text-[#68737d]">
                      {bn ? "এই বিজ্ঞাপনের মেয়াদ শেষ।" : "This post has closed."}
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="market-panel mt-6 p-7">
            <h2 className="text-2xl text-[#0b1f3a]">
              {bn ? "এখনও কোনো আবেদন করেননি" : "No applications yet"}
            </h2>
            <p className="market-muted mt-2 leading-6">
              {bn
                ? "চাকরির তালিকা দেখুন। উপযুক্ত কাজ পেলে আবেদন করুন।"
                : "Browse current jobs and submit an application when you find a suitable role."}
            </p>
            <Link
              className="market-button mt-5"
              href={bn ? "/bn/jobs" : "/jobs"}
            >
              {bn ? "সব দেশের চাকরি দেখুন →" : "Browse jobs worldwide →"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
