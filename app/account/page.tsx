import EmployerTerms,{version} from "@/components/EmployerTerms";
import {updateWorkerConsentAction} from "@/app/marketplace/actions";
import {workerBangla} from "@/lib/worker-language";
import WorkerLanguage from "@/components/WorkerLanguage";
import {workerLabel} from "@/lib/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BRAND } from "@/lib/constants";
import { isMarketplaceAdmin } from "@/lib/marketplace-server";
import { requireMarketplaceUser } from "@/lib/marketplace-server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { logoutAction } from "@/app/marketplace/actions";

export const metadata: Metadata = { title: "My Marketplace Account", robots: { index: false, follow: false } };

export default async function AccountHome({ searchParams }: { searchParams: Promise<{ lang?:string;error?:string;welcome?: string; passwordUpdated?: string }> }) {
  if (!isSupabaseConfigured()) redirect("/account/login?setup=1");
  const params = await searchParams;
  const { supabase, user } = await requireMarketplaceUser("/account");
  const [{ data: employer }, { data: review }, { data: worker }, { data: privateProfile }, { data: applications }, { data: jobs }, { data: introductions }] =
    await Promise.all([
      supabase.from("employers").select("company_name").eq("user_id", user.id).maybeSingle(),
      supabase.from("employer_reviews").select("status,review_note").eq("user_id", user.id).maybeSingle(),
      supabase.from("worker_profiles").select("candidate_code,current_role_title,discoverable").eq("user_id", user.id).maybeSingle(),
      supabase.from("worker_private_profiles").select("full_name").eq("user_id", user.id).maybeSingle(),
      supabase.from("applications").select("id,status").eq("candidate_id", user.id),
      supabase.from("jobs").select("id,status").eq("employer_id", user.id),
      supabase.from("introduction_requests").select("id,candidate_id,worker_consent,team_status,message").or("employer_id.eq." + user.id + ",candidate_id.eq." + user.id),
    ]);
  const bangla=!!worker&&!employer&&await workerBangla(params.lang);
 const admin = isMarketplaceAdmin(user.email);

  const pending=introductions?.filter(x=>x.candidate_id===user.id&&x.worker_consent===null&&x.team_status==="awaiting_worker")||[];
 const terms=employer?(await supabase.from("employer_terms").select("version").eq("owner_id",user.id).eq("version",version).maybeSingle()).data:null;
 return (
    <div lang={bangla?"bn":"en"} className="market-surface min-h-[60vh] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        {worker&&!employer&&<WorkerLanguage bangla={bangla}/>}<header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="market-kicker">{bangla ? "আমার অ্যাকাউন্ট" : "Your workspace"}</p>
            <h1 className="mt-2 text-4xl text-[#0b1f3a]">{bangla ? "স্বাগতম" : "Welcome"}{privateProfile?.full_name ? ", " + privateProfile.full_name.split(" ")[0] : ""}</h1>
            <p className="market-muted mt-2 text-sm">{bangla ? "ইমেইল" : "Signed in as"} {user.email}</p>
          </div>
          <form action={logoutAction}><button className="market-link min-h-11" type="submit">{bangla ? "সাইন আউট" : "Sign out"}</button></form>
        </header>
        {params.welcome ? <p className="market-status mt-5">{bangla ? "অ্যাকাউন্ট তৈরি হয়েছে। আপনার তথ্য পূরণ করুন।" : "Your account is ready. Complete your details to get started."}</p> : null}
        {params.passwordUpdated ? <p className="market-status mt-5">{bangla ? "পাসওয়ার্ড বদলানো হয়েছে।" : "Your password has been updated."}</p> : null}

        {employer&&params.error&&<p role="alert">{params.error}</p>}{employer&&!terms&&<EmployerTerms/>}
{worker&&<section className="market-panel mt-6 grid gap-3 p-5"><Link className="market-link" href="/account/introductions">{bangla?"পরিচয়ের অনুরোধ":"Introduction requests"} · {pending.length} {bangla?"অপেক্ষায়":"pending"} →</Link>
{pending.map(r=><form className="grid gap-3" key={r.id} action={updateWorkerConsentAction}><input type="hidden" name="request_id" value={r.id}/><p>{r.message}</p><p>{bangla?"এই কাজ নিয়ে আমাদের দল কি আপনার সঙ্গে যোগাযোগ করতে পারে?":"May our team contact you about this request?"}</p><button className="market-button" name="worker_consent" value="yes">{bangla?"হ্যাঁ, যোগাযোগ করুন":"Yes, contact me"}</button><button name="worker_consent" value="no">{bangla?"না, রাজি নই":"Decline"}</button></form>)}</section>}
<div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {worker ? (
            <>
              <article className="market-panel p-6">
                <p className="market-kicker">{bangla ? "কর্মীর প্রোফাইল" : "Worker profile"}</p>
                <h2 className="mt-2 text-2xl text-[#0b1f3a]">{worker.candidate_code}</h2>
                <p className="market-muted mt-2 text-sm">{workerLabel(worker.current_role_title,bangla) || (bangla?"আপনার পেশা যোগ করুন":"Add your trade or current role")} · {worker.discoverable ? (bangla?"তালিকায় আছে":"In opt-in directory") : (bangla?"তালিকায় নেই":"Not in employer directory")}</p>
                <Link className="market-link mt-4 inline-flex min-h-11 items-center text-sm" href="/account/profile">{bangla ? "প্রোফাইল বদলান →" : "Edit profile →"}</Link><Link className="market-link block" href="/portfolio">{bangla?"কাজের প্রোফাইল তৈরি করুন":"Build portfolio"}</Link>
              </article>
              <article className="market-panel p-6">
                <p className="market-kicker">{bangla ? "আবেদন" : "Applications"}</p>
                <h2 className="mt-2 text-3xl text-[#0b1f3a]">{applications?.length ?? 0}</h2>
                <p className="market-muted mt-2 text-sm">{bangla ? "যেসব চাকরিতে আবেদন করেছেন।" : "Applications submitted to open vacancies."}</p>
                <Link className="market-link mt-4 inline-flex min-h-11 items-center text-sm" href="/account/applications">{bangla ? "আবেদন দেখুন →" : "View applications →"}</Link>
              </article>
              <article className="market-panel p-6">
                <p className="market-kicker">{bangla ? "আপনার সিভি" : "Your CV"}</p>
                <h2 className="mt-2 text-2xl text-[#0b1f3a]">{bangla ? "ব্যক্তিগত নথি" : "Private documents"}</h2>
                <p className="market-muted mt-2 text-sm">{bangla ? "সিভি আপলোড করুন বা মুছুন। নিয়োগকর্তারা এই ফাইল দেখতে পাবেন না।" : "Upload or remove your CV. Employers cannot browse these files."}</p>
                <Link className="market-link mt-4 inline-flex min-h-11 items-center text-sm" href="/account/documents">{bangla ? "নথি দেখুন →" : "Manage documents →"}</Link>
              </article>
            </>
          ) : null}

          {employer ? (
            <>
              <article className="market-panel p-6">
                <p className="market-kicker">Employer account</p>
                <h2 className="mt-2 text-2xl text-[#0b1f3a]">{employer.company_name}</h2>
                <p className="mt-2 text-sm text-[#596776]">Business review: <span className="font-semibold capitalize text-[#344b5b]">{review?.status ?? "pending"}</span></p>
                {review?.status === "pending" ? <p className="mt-2 text-xs leading-5 text-[#68737d]">You can prepare drafts and submit documents now. Publication requires business verification and vacancy approval.</p> : null}
                {review?.review_note ? <p className="mt-2 text-sm leading-5 text-[#596776]">{review.review_note}</p> : null}
                <Link className="market-link mt-3 inline-flex min-h-11 items-center text-sm" href="/account/profile">Edit company details →</Link>
              </article>
              <article className="market-panel p-6">
                <p className="market-kicker">Your vacancies</p>
                <h2 className="mt-2 text-3xl text-[#0b1f3a]">{jobs?.length ?? 0}</h2>
                <p className="market-muted mt-2 text-sm">Manage drafts, review applications and close filled roles.</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <Link className="market-link inline-flex min-h-10 items-center" href="/verification">Drafts and evidence →</Link><Link className="market-link inline-flex min-h-10 items-center" href="/account/jobs">Manage jobs →</Link>
                  <Link className="market-link inline-flex min-h-10 items-center" href="/employers/post-job">Post a vacancy +</Link>
                </div>
              </article>
              <article className="market-panel p-6">
                <p className="market-kicker">Candidates and introductions</p>
                <h2 className="mt-2 text-2xl text-[#0b1f3a]">Your hiring pipeline</h2>
                <p className="market-muted mt-2 text-sm">{introductions?.length ?? 0} introduction request(s) · applications are reviewed in your account.</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <Link className="market-link inline-flex min-h-10 items-center" href="/employers/applications">Review applications →</Link>
                  <Link className="market-link inline-flex min-h-10 items-center" href="/account/introductions">Introduction requests →</Link><Link className="market-link" href="/talent">Browse profiles →</Link>
                </div>
              </article>
            </>
          ) : null}

          {!worker && !employer && !admin ? (
            <article className="market-panel p-6">
              <h2 className="text-2xl text-[#0b1f3a]">Finish setting up your account</h2>{user.identities?.some(identity=>identity.provider==="google")&&<Link className="market-button" href="/account/finish">Continue with Google</Link>}
              <p className="market-muted mt-2 text-sm leading-6">We couldn&apos;t find a worker or employer profile for this sign-in. Contact our team at {BRAND.email} so we can help.</p>
            </article>
          ) : null}

          {admin ? (
            <article className="rounded-xl bg-[#102943] p-6 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-[#e1ca8e]">Team tools</p>
              <h2 className="mt-2 text-2xl text-white">Marketplace administration</h2>
              <p className="mt-2 text-sm leading-6 text-white/75">Review employer accounts, reported vacancies and worker introduction requests.</p>
              <Link className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#e1ca8e] underline underline-offset-4" href="/admin">Open administration →</Link>
            </article>
          ) : null}

          <article className="market-panel p-6">
            <p className="market-kicker">{bangla ? "আরও দেখুন" : "Keep going"}</p>
            <h2 className="mt-2 text-2xl text-[#0b1f3a]">{bangla ? "বিশ্বজুড়ে চাকরি" : "Worldwide job marketplace"}</h2>
            <div className="mt-2 grid gap-2 text-sm">
              <Link className="market-link inline-flex min-h-10 items-center" href={bangla?"/bn/jobs":"/jobs"}>{bangla ? "চাকরি খুঁজুন →" : "Browse current vacancies →"}</Link>
              <Link className="market-link inline-flex min-h-10 items-center" href={bangla?"/marketplace-privacy?lang=bn":"/marketplace-privacy"}>{bangla ? "গোপনীয়তা ও নথির ব্যবহার →" : "Privacy and document handling →"}</Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
