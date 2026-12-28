import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Jordan garment jobs: BOESL interviews for Jerash in January 2027",
  description: "Check the five Dhaka interview dates for 500 machine operator positions at Jerash and the date conflict in Galaxy Apparel’s separate notice.",
  path: "/news/jordan-boesl-garment-interviews-january-2027",
});

export default function JordanGarmentNews() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-base leading-8 text-neutral-700">
      <p className="eyebrow">Jordan recruitment news · 28 December 2026</p>
      <h1 className="font-serif text-4xl leading-tight text-[#0B1F3A]">
        BOESL announces January interviews for 500 garment machine operators in Jordan
      </h1>
      <p>
        Bangladesh Overseas Employment and Services Limited (BOESL) published
        two <a className="underline" href="https://boesl.gov.bd/pages/reports/6922df90dbfbab28ce06ff13">Jordan garment recruitment notices on 28 December</a>.
        Jerash Garments &amp; Fashion Mfg. Co. Ltd. has listed five interview dates in Dhaka.
        Galaxy Apparel Industry Ltd. Co. has a separate notice with a date that needs confirmation.
      </p>
      <h2 className="font-serif text-2xl">Jerash interviews in Dhaka</h2>
      <p>
        The <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/2310ea26-af5c-439f-b192-d2130cc77c59.pdf">Jerash notice (PDF, Bangla)</a> lists
        500 positions for women aged 20 to 35 with practical machine operating experience.
        Candidates should report in person by <strong>8 am Bangladesh time</strong> on
        <strong> 1, 8, 15, 22 or 29 January 2027</strong> at the Bangladesh-Korea Technical
        Training Centre on Darus Salam Road, Mirpur, Dhaka. Check the BOESL notice for
        any changes before travelling.
      </p>
      <p>
        Bring your original passport, the required passport copies and photos, your current
        workplace ID or attendance card, a copy of your voter ID and any education or
        experience certificates. Check the PDF for the exact copy requirements.
        Candidates must pass a trade or skills test. BOESL says to pay it only
        after final selection, through a bank.
      </p>
      <h2 className="font-serif text-2xl">Galaxy applicants should confirm the date first</h2>
      <p>
        The <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/1351c62a-38bb-4f96-b0da-08fe1e7c6ef0.pdf">Galaxy notice (PDF, Bangla)</a> lists
        125 positions for experienced women aged 20 to 36. It gives 1 January 2026
        as the interview date, nearly a year before publication. Confirm the date and
        venue directly with BOESL before travelling. The Jerash schedule applies only to Jerash.
      </p>
      <h2 className="font-serif text-2xl">Planning a separate recruitment round?</h2>
      <p>
        These vacancies belong to the two named employers and recruitment runs through BOESL.
        Other employers hiring from Bangladesh can <Link className="underline" href="/hire">prepare a hiring brief</Link> or
        <Link className="underline" href="/contact"> contact us</Link> to discuss their own requirements.
      </p>
      <Link href="/news" className="inline-block font-medium text-[#0B1F3A] underline">All recruitment news</Link>
    </article>
  );
}
