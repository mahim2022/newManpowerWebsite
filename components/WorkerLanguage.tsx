"use client";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
function remember(language: string) {
  document.cookie =
    "worker-language=" + language + "; Path=/; Max-Age=31536000; SameSite=Lax";
}
export default function WorkerLanguage({ bangla }: { bangla: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  useEffect(() => {
    const lang = new URLSearchParams(location.search).get("lang");
    if (lang === "bn" || lang === "en") remember(lang);
  }, [bangla]);
  return (
    <div
      className="mb-4 inline-flex gap-1 rounded-xl bg-[#edf2f1] p-1"
      role="group"
      aria-label="ভাষা / Language"
    >
      {(["bn", "en"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-pressed={bangla === (lang === "bn")}
          disabled={pending}
          className="min-h-11 rounded-lg px-4 font-semibold text-[#0b1f3a] aria-pressed:bg-[#0b1f3a] aria-pressed:text-white"
          onClick={() => {
            remember(lang);
            const url = new URL(location.href);
            url.searchParams.set("lang", lang);
            start(() =>
              router.replace(url.pathname + url.search, { scroll: false }),
            );
          }}
        >
          {lang === "bn" ? "বাংলা" : "English"}
        </button>
      ))}
    </div>
  );
}
