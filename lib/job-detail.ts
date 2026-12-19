import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type Job = {
  id: string;
  slug: string;
  employer_id: string;
  employer_name: string;
  title: string;
  category: string;
  location: string;
  country: string;
  employment_type: "Full-time" | "Contract" | "Temporary";
  positions: number;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  salary_period: string;
  description: string;
  requirements: string[];
  accommodation: string;
  application_instructions: string;
  created_at: string;
  expires_at: string;
};

export const getJob = cache(async function getJob(slug: string): Promise<Job | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "open")
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();
  if (error) throw error;
  return data as Job | null;
});

const regions = new Intl.DisplayNames("en", { type: "region", fallback: "none" });
const codes = new Map<string, string>([["turkey", "TR"], ["usa", "US"], ["uk", "GB"], ["uae", "AE"], ["hong kong", "HK"]]);
for (const first of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
  for (const second of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    const code = first + second;
    const name = regions.of(code);
    if (name) codes.set(name.toLowerCase(), code);
  }
}

export function jobAddress(job: Job) {
  const location = job.location.trim();
  const country = job.country.trim();
  const specific = location.toLowerCase() !== country.toLowerCase()
    && !/to be confirmed|tbc|tbd|various|nationwide|multiple|undecided/i.test(location);
  return {
    "@type": "PostalAddress",
    addressCountry: codes.get(country.toLowerCase()) ?? country,
    ...(specific ? { addressLocality: location } : {}),
  };
}
