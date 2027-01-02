import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Malaysia ESD 2027 projections and the 2026 balance deadline",
  description: "Check Malaysia’s 2027 EP and PVP projections, the expired 2026 balance and the January succession plan briefing for employers.",
  path: "/news/malaysia-esd-expatriate-projections-2027",
});

export default function ProjectionNews() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-base leading-8 text-neutral-700">
      <p className="eyebrow">Malaysia employer news · 16 December 2026 · Updated 2 January 2027</p>
      <h1 className="font-serif text-4xl leading-tight text-[#0B1F3A]">Malaysia’s 2027 expatriate projections and the 31 December deadline</h1>
      <p>Employers registered with Malaysia’s Expatriate Services Division (ESD) had until <strong>31 December 2026</strong> to use their 2026 projection balance. Unused places expired and cannot carry over. Plan this year’s Employment Pass (EP) and Professional Visit Pass (PVP) needs separately.</p>
      <h2 className="font-serif text-2xl">When can employers apply for 2027?</h2>
      <p>The <a className="underline" href="https://esd.imi.gov.my/portal/latest-news/announcement/myxpats-projection-2027/">10 December MYXpats announcement</a> gives two dates. Its heading says 15 December and its instructions say 20 December. Check whether 2027 is selectable in your ESD account and confirm availability with the MYXpats helpdesk before committing to a filing date.</p>
      <h2 className="font-serif text-2xl">What to prepare</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Update your company’s e-SSM information and confirm the 2027 projection year.</li>
        <li>Prepare a reason for the positions requested, local and foreign staff counts and a breakdown by job level.</li>
        <li>In ESD Online, open Applications, find Projection under Setting and check the year before requesting a new projection.</li>
      </ol>
      <h2 className="font-serif text-2xl">Check the succession plan requirement and January briefing</h2>
      <p>MYXpats announced additional online employer briefings on 21 December for the expatriate succession plan requirement effective 1 January 2027. Check whether your application falls within the requirement.</p>
      <p>On 2 January, MYXpats listed registration as open for <strong>12 January 2027 at 2.30 pm</strong> and <strong>14 January at 10 am and 2.30 pm</strong> Malaysian time. Both dates have one-hour sessions. Registration was closed for 5 and 7 January and the 12 January morning session.</p>
      <p>Check current availability and register one representative per company through the <a className="underline" href="https://esd.imi.gov.my/portal/latest-news/announcement/succession-plan-briefing-2027/">official MYXpats briefing notice</a>. Places are limited to 50 attendees per session, and successful registrations are confirmed by email.</p>
      <p>The notice prints 2026 for the 19, 21, 26 and 28 January sessions. Confirm the year with MYXpats before relying on those dates.</p>
      <h2 className="font-serif text-2xl">Hiring general workers from Bangladesh?</h2>
      <p>This announcement covers expatriate projections only. It does not open a general worker intake or grant a foreign worker quota. Use the <Link href="/malaysia/foreign-worker-quota" className="underline">Malaysia foreign worker quota guide</Link> to check which approvals apply to your hiring plan.</p>
    </article>
  );
}
