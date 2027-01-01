import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Malaysia Demand Letter for Bangladesh Workers | Employer Checks",
  description:
    "Compare the employer’s demand letter with the Malaysian quota approval, agency authority and employment contract before seeking attestation.",
  path: "/guides/malaysia-demand-letter-bangladesh-workers",
});

export default function MalaysiaDemandLetterGuide() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-base leading-8 text-neutral-700">
      <p className="eyebrow">Employer guide · 1 January 2027</p>
      <h1 className="font-serif text-4xl leading-tight text-[#0B1A32]">
        How to check a Malaysia demand letter for workers from Bangladesh
      </h1>
      <p>
        Before signing a demand letter, compare the number of workers you want with the
        places you can still use. Then check that the agency and the contract describe
        the same job. This review is for a Malaysian employer with an approval in hand.
        If you are still applying, start with the <Link className="underline" href="/malaysia/foreign-worker-quota">foreign worker quota guide</Link>.
      </p>

      <h2 className="font-serif text-2xl">Worked example for a factory order</h2>
      <p>
        A factory has approval for 40 workers and has already allocated 15 places to
        an earlier order. Its new draft asks for 30 operators. Even if all other
        conditions match, the factory has only 25 places left. Five requests exceed
        the balance. Ask the person responsible for the earlier order to confirm the
        allocation before changing the letter.
      </p>
      <p>
        If the new draft also names a second factory, check that site against the
        approval. A lower headcount alone cannot settle a site discrepancy. Hold the
        order until the employer confirms the scope in writing. This example uses
        invented figures to illustrate the check.
      </p>

      <h2 className="font-serif text-2xl">Four checks before the employer signs</h2>
      <ol className="list-decimal space-y-4 pl-6">
        <li>
          <strong>Identify the employer.</strong> Match the registered name and company
          number to the approval. If the letter uses a trading name, document the
          connection. Check the signatory’s authority and the actual worksite.
        </li>
        <li>
          <strong>Reconcile the order.</strong> Write down the approval reference,
          validity, sector, source country and permitted channel. Deduct earlier
          allocations and compare each role with the approved scope. Resolve any
          discrepancy before inviting candidates.
        </li>
        <li>
          <strong>Check who can act.</strong> Compare the named Bangladesh agency with
          the employer’s agreement. If a Malaysian agency is involved, check its
          licence and written authority for this order using the
          <Link className="underline" href="/malaysia#agency-checks"> agency checks</Link>.
        </li>
        <li>
          <strong>Read the contract alongside the letter.</strong> Match the job,
          basic monthly wage, hours, overtime terms, accommodation and deductions.
          If a quoted monthly total includes overtime, ask for the basic wage and
          overtime calculation separately. Correct conflicting versions before signing.
        </li>
      </ol>

      <h2 className="font-serif text-2xl">Confirm the attestation route</h2>
      <p>
        The <a className="underline" href="https://www.bdhckl.gov.bd/downloads/">Bangladesh High Commission in Kuala Lumpur</a>
        {" "}lists a demand letter checklist for extension approvals. It includes a
        signed demand letter, the quota approval and its English translation, an
        employment contract signed on every page and an agreement with the Bangladesh
        agency. Ask the mission which checklist, submission channel and signatory rules
        apply to your specific approval before filing.
      </p>
      <p>
        The <a className="underline" href="https://www.imi.gov.my/index.php/en/main-services/foreign-worker/">Malaysia Immigration Department’s foreign worker guidance</a>
        {" "}sets out quota and entry requirements. A consistent document set gives
        the employer a basis for review. Attestation, visa and work-pass decisions
        remain with the relevant authorities. Both sources checked 1 January 2027.
      </p>
      <p>
        <Link className="font-medium underline" href="/contact">Discuss your order with our recruitment team</Link>
        {" "}and share the sector, role, remaining headcount and the discrepancy you
        need to resolve. Leave personal identity documents out of the initial enquiry.
      </p>
    </article>
  );
}
