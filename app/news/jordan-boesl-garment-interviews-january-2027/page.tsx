import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Jordan garment jobs: BOESL interviews in Dhaka in January 2027",
  description: "Jerash lists interviews in Mirpur on 8, 15, 22 and 29 January 2027. Check BOESL’s notice for requirements and confirm the conflicting Galaxy date.",
  path: "/news/jordan-boesl-garment-interviews-january-2027",
});

export default function JordanGarmentNews() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-base leading-8 text-neutral-700">
      <p className="eyebrow">Jordan recruitment news · 28 December 2026 · Updated 2 January 2027</p>
      <h1 className="font-serif text-4xl leading-tight text-[#0B1F3A]">
        BOESL lists January interviews for 1,065 garment machine operators in Jordan
      </h1>
      <p>
        Jerash lists four remaining interview dates in Mirpur, Dhaka, on
        <strong> 8, 15, 22 and 29 January 2027</strong>. The 1 January rounds have ended,
        as have the 2 January interviews for Classic Fashion and GIA Apparel.
        Check the latest BOESL notice before travelling.
      </p>
      <p>
        Bangladesh Overseas Employment and Services Limited (BOESL) added four employers
        to its <a className="underline" href="https://boesl.gov.bd/pages/reports/6922df90dbfbab28ce06ff13">Jordan garment recruitment list</a> on 29 December.
        Their 565 positions brought the advertised total to 1,065, including 500 at Jerash.
        BOESL’s notices give the original totals. Check with BOESL for remaining vacancies.
        Galaxy Apparel lists another 125 positions with a conflicting date.
      </p>
      <h2 className="font-serif text-2xl">Friends and Atlanta Garments · 1 January only</h2>
      <p>
        Both notices listed a single interview date at the Women’s Technical Training Centre
        on Darus Salam Road, Mirpur. That round has ended.
      </p>
      <p>
        <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/7396a58a-3097-4b18-b322-4b5dd69d858e.pdf">Friends (PDF, Bangla)</a> lists
        50 positions for women and 15 for men aged 20 to 35. Men must have passed HSC,
        bring their certificate and current work ID, and have three years of experience.
        The notice specifies sewing machines and operations for the men’s roles.
      </p>
      <p>
        <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/f0e88da0-f20b-402c-9f0d-793e9ae20402.pdf">Atlanta Garments (PDF, Bangla)</a> lists
        100 positions for experienced women aged 20 to 35. Both notices asked candidates
        to bring their passport, four passport photos, work ID or attendance card,
        a voter ID copy and three mobile numbers.
      </p>
      <h2 className="font-serif text-2xl">Classic Fashion and GIA Apparel · 1 and 2 January</h2>
      <p>
        Both employers scheduled interviews at 8 am Bangladesh time at the Bangladesh-Korea
        Technical Training Centre on Darus Salam Road, Mirpur. Both dates have passed.
      </p>
      <p>
        <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/8f816d57-db85-4656-83b7-f384f92cd710.pdf">Classic Fashion (PDF, Bangla)</a> lists
        300 positions and <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/d3a18ce3-f6d2-4844-b945-a58cc32f6b4c.pdf">GIA Apparel (PDF, Bangla)</a> lists
        200. Both sought experienced women and gave preference to candidates with relevant
        BMET training certificates. Both notices advised mothers of children under five
        against applying.
      </p>
      <h2 className="font-serif text-2xl">Jerash interviews in Dhaka</h2>
      <p>
        The <a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/11/2310ea26-af5c-439f-b192-d2130cc77c59.pdf">Jerash notice (PDF, Bangla)</a> lists
        500 positions for women aged 20 to 35 with practical machine operating experience.
        Candidates should report in person by <strong>8 am Bangladesh time</strong> on
        <strong> 8, 15, 22 or 29 January 2027</strong> at the Bangladesh-Korea Technical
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
        Recruitment for these employers runs through BOESL.
        Other employers hiring from Bangladesh can <Link className="underline" href="/hire">prepare a hiring brief</Link> or
        <Link className="underline" href="/contact"> contact us</Link> to discuss their own requirements.
      </p>
      <Link href="/news" className="inline-block font-medium text-[#0B1F3A] underline">All recruitment news</Link>
    </article>
  );
}
