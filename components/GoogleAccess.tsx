import { getSupabaseEnv } from "@/lib/supabase/env";
import { googleAccess } from "@/app/marketplace/actions";

export default async function GoogleAccess({
  bangla = false,
  type = "worker",
  next = "/account",
}: {
  bangla?: boolean;
  type?: string;
  next?: string;
}) {
  const env = getSupabaseEnv();
  if (!env) return null;
  try {
    const response = await fetch(env.url + "/auth/v1/settings", {
      headers: { apikey: env.key },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok || !(await response.json()).external?.google) return null;
  } catch {
    return null;
  }
  return (
    <form action={googleAccess} className="my-5 grid gap-3">
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="lang" value={bangla ? "bn" : "en"} />
      <button className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-[#747775] bg-white px-4 text-base font-medium text-[#1f1f1f] hover:bg-gray-50">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 18 18">
          <path
            fill="#4285F4"
            d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.797 2.716v2.258h2.909c1.702-1.567 2.684-3.875 2.684-6.614Z"
          />
          <path
            fill="#34A853"
            d="M9 18c2.43 0 4.467-.806 5.956-2.181l-2.909-2.258c-.806.54-1.837.859-3.047.859-2.344 0-4.328-1.583-5.036-3.71H.957v2.331A9 9 0 0 0 9 18Z"
          />
          <path
            fill="#FBBC05"
            d="M3.964 10.71a5.41 5.41 0 0 1 0-3.42V4.959H.957a9 9 0 0 0 0 8.082Z"
          />
          <path
            fill="#EA4335"
            d="M9 3.58c1.32 0 2.505.454 3.437 1.345l2.579-2.579C13.463.9 11.43 0 9 0A9 9 0 0 0 .957 4.959L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"
          />
        </svg>
        {bangla ? "Google দিয়ে চালিয়ে যান" : "Continue with Google"}
      </button>
      <p className="text-center text-sm text-slate-600">
        {bangla ? "অথবা ইমেইল ব্যবহার করুন" : "Or use email"}
      </p>
    </form>
  );
}
