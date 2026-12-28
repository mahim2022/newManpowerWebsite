import GoogleAccess from "@/components/GoogleAccess";
import {workerBangla,workerMessage} from "@/lib/worker-language";
import WorkerLanguage from "@/components/WorkerLanguage";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BRAND } from "@/lib/constants";
import { emailAccess, loginAction, passwordResetAction } from "@/app/marketplace/actions";
import { safeNextPath } from "@/lib/marketplace";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Sign In | Bangladesh Labour Supply Marketplace",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ type?:string; next?: string; error?: string; setup?: string; sent?:string; resetSent?: string; lang?: string }> }) {
  const params = await searchParams;
  const employer=params.type==="employer"||String(params.next).startsWith("/talent")||String(params.next).startsWith("/employers");const bangla=!employer&&await workerBangla(params.lang,params.type==="worker"||String(params.next).startsWith("/portfolio")===true);
  const next = safeNextPath(params.next, "/account");
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data.user) redirect(next);
  }

  return (
    <div className="market-surface min-h-[calc(100vh-11rem)] px-5 py-12 sm:px-8 sm:py-16">
      <section lang={bangla?"bn":"en"} className="market-panel mx-auto max-w-xl p-6 sm:p-10">{!employer&&<WorkerLanguage bangla={bangla}/>}
        <p className="market-kicker">{bangla ? "নিরাপদ অ্যাকাউন্ট প্রবেশ" : "Secure account access"}</p>
        <h1 className="mt-2 text-4xl text-[#0b1f3a]">{bangla ? "আবার স্বাগতম" : "Welcome back"}</h1>
        <p className="market-muted mt-3 leading-6">{bangla ? "আবেদন, চাকরির বিজ্ঞাপন, কর্মী প্রোফাইল বা পরিচয়-অনুরোধ পরিচালনা করতে সাইন ইন করুন।" : "Sign in to manage applications, job listings, your worker profile or introduction requests."}</p>
        {params.error ? <p className="market-status market-status-error mt-5" role="alert">{workerMessage(params.error,bangla)}</p> : null}
        {params.setup ? <p className="market-status market-status-warning mt-5">{bangla ? "আপাতত সাইন ইন করা যাচ্ছে না। কিছুক্ষণ পর আবার চেষ্টা করুন।" : "Sign-in is temporarily unavailable. Please try again later."}</p> : null}
        {params.resetSent ? <p className="market-status mt-5" role="status">{bangla ? "অ্যাকাউন্ট থাকলে পাসওয়ার্ড বদলানোর লিংক পাঠানো হয়েছে।" : "If that account exists, a password reset link has been sent."}</p> : null}
        {params.sent&&<p role="status">{bangla ? "আগে নিবন্ধন করে থাকলে ইমেইল দেখুন এবং এই ব্রাউজারে লিংকটি খুলুন।" : "If registered, check your email and open the link in this browser."}</p>}
        <GoogleAccess bangla={bangla} type={employer?"employer":"worker"} next={next}/><form action={emailAccess} className="mt-6 grid gap-3">
          <input type="hidden" name="type" value={employer?"employer":"worker"}/><input type="hidden" name="lang" value={bangla?"bn":"en"}/><input type="hidden" name="next" value={next}/>
          <label className="market-label">{bangla ? "অ্যাকাউন্টের ইমেইল" : "Account email"}<input type="email" name="email" required className="market-input"/></label>
          <button className="market-button">{bangla ? "ইমেইলে সাইন ইনের লিংক পাঠান" : "Email me a sign-in link"}</button>
        </form>
        <p className="mt-5 text-center">{bangla ? "অথবা পাসওয়ার্ড ব্যবহার করুন" : "Or use your password"}</p>
        <form action={loginAction} className="mt-6 grid gap-4">
          <input type="hidden" name="type" value={employer?"employer":"worker"}/><input type="hidden" name="lang" value={bangla?"bn":"en"}/><input type="hidden" name="next" value={next} />
          <label className="market-label">{bangla ? "ইমেইল" : "Email"}
            <input className="market-input" type="email" name="email" autoComplete="email" required maxLength={254} />
          </label>
          <label className="market-label">{bangla ? "পাসওয়ার্ড" : "Password"}
            <input className="market-input" type="password" name="password" autoComplete="current-password" required maxLength={200} />
          </label>
          <button className="market-button w-full" type="submit">{bangla ? "সাইন ইন" : "Sign in"} <span aria-hidden="true">→</span></button>
        </form>
        <details className="mt-5 rounded-lg bg-[#f4f2ec] p-4">
          <summary className="text-sm font-semibold text-[#35495b]">{bangla ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot your password?"}</summary>
          <form action={passwordResetAction} className="mt-4 grid gap-3">
            <label className="market-label">{bangla ? "অ্যাকাউন্টের ইমেইল" : "Account email"}
              <input className="market-input" type="email" name="email" required maxLength={254} />
            </label>
            <button className="market-button" type="submit">{bangla ? "পাসওয়ার্ড বদলানোর লিংক পাঠান" : "Send reset link"}</button>
          </form>
        </details>
        <p className="mt-6 text-center text-sm text-[#596776]">{bangla ? "অ্যাকাউন্ট নেই?" : "Need an account?"} <Link className="market-link" href={bangla ? "/account/register?type=worker&lang=bn" : employer?"/account/register?type=employer":"/account/register?lang=en"}>{bangla ? "এখানে খুলুন" : "Register here"}</Link></p>
        <p className="mt-5 text-center text-xs text-[#77818a]">{bangla ? "সহায়তা দরকার?" : "Need help?"} <a className="market-link" href={"mailto:" + BRAND.email}>{BRAND.email}</a></p>
      </section>
    </div>
  );
}
