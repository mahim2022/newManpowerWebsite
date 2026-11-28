import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({ title: "Bangladesh–Kosovo Labour Mobility Update | News", description: "Bangladesh and Kosovo discussed labour mobility in 2026. Bangladesh proposed skilled-worker cooperation, but no recruitment programme or vacancies have been announced.", path: "/news/bangladesh-kosovo-labour-mobility-2026" });

export default function KosovoNews() {
  return <article className="mx-auto max-w-4xl px-6 py-20 lg:px-10">
    <p className="eyebrow">Labour mobility news · 23 November 2026 · Updated 29 November 2026</p>
    <h1 className="mt-5 font-serif text-4xl leading-tight text-[#0B1F3A] sm:text-5xl">Bangladesh and Kosovo discuss labour mobility cooperation</h1>
    <div className="mt-8 space-y-6 text-base leading-8 text-neutral-700">
      <p>Bangladesh and Kosovo discussed labour mobility during foreign office consultations in Prishtina on 13 August 2026. Their joint communiqué recognised demand for labour mobility and the importance of a structured framework for recruiting and employing Bangladeshi workers in Kosovo.</p>
      <p>The two sides agreed to explore possible government-to-government cooperation. The communiqué did not announce an open recruitment programme, specific occupations, application dates or an implementation timetable.</p>
      <p><strong>Further official context, 14 November 2026:</strong> Bangladesh’s <a className="underline" href="https://mofa.gov.bd/pages/press-releases/ms-fitore-pacolli-dalipi-minister-for-environment-and-spatial-planning-of-kosovo-called-on-state-minister-for-foreign-affairs-ms-shama-obaed-islam-mp-on-the-sidelines-of-cop31-deeper-bilateral-engagements-explored-e48yr4-6af97c592395180813ad8569">Ministry of Foreign Affairs reported</a> that its State Minister proposed government-to-government cooperation so skilled Bangladeshi professionals could work in shortage areas in Kosovo. The Kosovar Minister took note of the proposal. The statement does not announce a signed framework or live vacancies.</p>
      <p>Employers should await further official details before treating these discussions as an available recruitment route. We will monitor announcements for a concrete framework, eligibility and next steps. Employers interested in future recruitment can <Link className="underline" href="/contact">contact us</Link> to discuss their workforce needs.</p>
      <p>Sources: <a className="underline" href="https://mofa.gov.bd/pages/press-releases/joint-communiqu-on-the-second-foreign-office-consultations-between-the-ministry-of-foreign-affairs-of-the-peoples-republic-of-bangladesh-and-the-ministry-of-foreign-affairs-and-diaspora-of-the-republic-of-kosovo-1kinmx-6a7e91ff6b7338af9272cde4">Bangladesh–Kosovo joint communiqué</a>, issued 13 August and published 14 August 2026; and the Bangladesh Ministry of Foreign Affairs statement on the 13 November meeting, published 14 November 2026.</p>
    </div>
    <Link href="/news" className="mt-8 inline-block font-medium text-[#0B1F3A] underline">All recruitment news</Link>
    </article>;
}
