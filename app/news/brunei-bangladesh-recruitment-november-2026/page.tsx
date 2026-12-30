import Link from "next/link";
import Image from "next/image";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({ title: "Brunei–Bangladesh Recruitment Notice Update | November 2026", description: "November 2026 BOESL notices covered Brunei labour and construction vacancies. OEP listings show expired and conflict with a later date in BOESL’s combined notice.", path: "/news/brunei-bangladesh-recruitment-november-2026" });

export default function BruneiNews() {
  return <article className="mx-auto max-w-4xl px-6 py-20 lg:px-10">
    <p className="eyebrow">Labour mobility news · 23 November 2026 · Updated 30 December 2026</p>
    <h1 className="mt-5 font-serif text-4xl leading-tight text-[#0B1F3A] sm:text-5xl">Brunei employers seek workers from Bangladesh through BOESL</h1>
    <p className="mt-5 border-l-2 border-[#C6A969] pl-4 leading-7 text-neutral-700">
      The November notices and the later December BOESL round have closed. The latest December circulars checked on 30 December also show a 15 December 2026 deadline. Jobseekers can check <a className="underline" href="https://www.oep.gov.bd/job-circulars">current OEP notices</a>. Brunei employers planning a new request can <Link className="underline" href="/brunei/how-to-hire-workers-from-bangladesh#employer-brief">prepare a hiring brief</Link>.
    </p>
    <p className="mt-4 leading-7 text-neutral-700">
      <strong>24 December update:</strong> BOESL published preliminary selection lists for several Brunei employers. Applicants who are listed should follow the official BOESL SMS for their next steps. The notices say BOESL fees are due only after candidates pass their medical examination. See the 24 December entry on the <a className="underline" href="https://boesl.gov.bd/pages/notices/">BOESL notice board</a>. Applications for those rounds remain closed.
    </p>
    <p className="mt-4 leading-7 text-neutral-700">
      <strong>30 December status check:</strong> The OEP job-circulars page showed multiple Brunei circulars with a 15 December deadline, including the Nur&rsquo;Sahzerra Contractors notice for four general workers. Its detail page records applications from 11 to 15 December 2026 and now marks the circular expired. These are historical, time-limited public notices, not a current opening or a private vacancy allocation. Employers should check the current OEP listing before relying on any Brunei recruitment notice.
    </p>
    <figure className="mt-8"><Image src="/images/brunei-construction-illustration.svg" alt="Illustration of construction buildings and a crane" width={1200} height={600} className="h-auto w-full rounded-xl" /><figcaption className="mt-2 text-sm text-neutral-500">Illustration of construction activity; not a depiction of the employers or vacancies.</figcaption></figure>
    <div className="mt-8 space-y-6 text-base leading-8 text-neutral-700">
      <p>Bangladesh’s Overseas Employment Platform published November 2026 notices for Brunei vacancies with Suzana Guru Contractor for labourers, helpers and masons, and with Bru Spark Technology for general labourers. The notices name BOESL as the recruiting agency. On 25 November the OEP listings showed applications open from 23 November at 10:00 am until 27 November 2026 at 4:00 pm.</p>
      <p><strong>Deadline clarification, 25 November:</strong> BOESL’s <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/10/9feccb0c-898a-4801-a104-d9de1957cef2.pdf">22 November combined notice</a>, which includes both employers, gives 29 November at 8:00 pm. This differs from the individual OEP listings.</p>
      <p><strong>Status check, 29 November:</strong> The <a className="underline" href="https://www.oep.gov.bd/job-circulars/srkarivabe-brunai-er-suzana-guru-contractor-kompanite-ovijng-krmee-nizog-bijngpti">Suzana Guru</a> and <a className="underline" href="https://www.oep.gov.bd/job-circulars/srkarivabe-brunai-er-bru-spark-technology-kompanite-sadharn-srmik-nizog-bijngpti">Bru Spark</a> OEP pages now show expired, with a 27 November 2026, 4:00 pm deadline. BOESL’s combined notice lists a later 29 November, 8:00 pm deadline. The OEP notices say their application links close after the listed deadline; the records reviewed do not confirm that the later date reopened the OEP route. Check with BOESL before relying on the later date.</p>
      <p>The notices describe renewable two-year contracts, eight-hour working days and a daily wage of BND 20 for these roles. Employers provide accommodation and airfare; workers pay for food. The published process requires applications through the official platform and employer selection. BOESL states that it has no agents or representatives for overseas recruitment.</p>
      <p>These recent notices document hiring demand for construction and general labour, but do not establish a private recruitment route or vacancy allocation for other agencies. Employers considering future hiring from Bangladesh can <Link className="underline" href="/contact">contact us</Link> to discuss their requirements and the applicable recruitment process.</p>
      <p>For the steps and documents involved, see our <Link className="underline" href="/brunei/how-to-hire-workers-from-bangladesh">Brunei employer hiring guide</Link>.</p>
      <p>Official sources: <a className="underline" href="https://www.oep.gov.bd/job-circulars/srkarivabe-brunai-er-suzana-guru-contractor-kompanite-ovijng-krmee-nizog-bijngpti">Suzana Guru notice</a>, <a className="underline" href="https://www.oep.gov.bd/job-circulars/srkarivabe-brunai-er-bru-spark-technology-kompanite-sadharn-srmik-nizog-bijngpti">Bru Spark notice</a> and <a className="underline" href="https://www.oep.gov.bd/job-circulars/srkarivabe-brunai-er-nur039-sahzerra-contractors-kompanite-srmik-nizog-bijngpti">Nur&rsquo;Sahzerra notice</a>; status checked 30 December 2026. Check the official notices for requirements, fees and updates.</p>
    </div>
    <Link href="/news" className="mt-8 inline-block font-medium text-[#0B1F3A] underline">All recruitment news</Link>
    </article>;
}
