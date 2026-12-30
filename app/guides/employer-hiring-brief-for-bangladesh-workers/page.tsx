import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Employer Hiring Brief for Bangladesh Workers",
  description:
    "A practical employer checklist for preparing a clear hiring brief before sourcing workers from Bangladesh.",
  path: "/guides/employer-hiring-brief-for-bangladesh-workers",
  keywords: [
    "employer hiring brief Bangladesh workers",
    "hire workers from Bangladesh checklist",
    "Bangladesh labour recruitment requirements",
  ],
});

export default function EmployerHiringBriefGuide() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16 lg:px-10">
      <p className="eyebrow">Employer guide · Updated 30 December 2026</p>
      <h1 className="mt-5 font-serif text-4xl leading-tight text-[#0B1F3A] sm:text-5xl">
        What to include in an employer hiring brief for workers from Bangladesh
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-700">
        A clear brief helps a recruitment partner check whether your request is
        suitable before candidate sourcing begins. It does not replace a quota,
        licence, work-permit or visa decision by the destination authorities.
      </p>

      <div className="mt-10 space-y-8 text-base leading-8 text-neutral-700">
        <section>
          <h2 className="font-serif text-3xl text-[#0B1F3A]">The one-page brief</h2>
          <p className="mt-3">
            Prepare one brief for each role group. Do not combine different
            trades when the duties, experience or assessment requirements differ.
          </p>
          <ol className="mt-5 list-decimal space-y-3 pl-6">
            <li><strong>Employer and worksite:</strong> legal or trading name, destination country, worksite address, industry and the person responsible for the request.</li>
            <li><strong>Roles and headcount:</strong> job title, number of workers, duties, tools or machinery used, and whether the role is general, semi-skilled or skilled.</li>
            <li><strong>Experience and selection:</strong> minimum experience, certificates, language needs, physical requirements and any trade test or interview method.</li>
            <li><strong>Employment terms:</strong> basic pay, overtime approach, working hours, rest days, contract length, accommodation, meals, transport, insurance and other benefits.</li>
            <li><strong>Timing:</strong> target start date, interview window, whether the date is flexible and any project deadline that affects mobilisation.</li>
            <li><strong>Compliance status:</strong> approvals or quota already obtained, local advertising completed where required, appointed destination-country agency and documents still outstanding.</li>
          </ol>
        </section>

        <section className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6 sm:p-8">
          <h2 className="font-serif text-3xl text-[#0B1F3A]">Use the destination checklist before promising a start date</h2>
          <p className="mt-3">
            The recruitment route is country-specific. For example, Malaysia
            says foreign-worker applications are subject to quota approval and
            lists Bangladesh among its permitted source countries. Brunei’s
            official immigration guidance lists a Foreign Worker Licence or BUR
            500, a foreign-worker recruitment licence, a Job Order and an
            employment-agency representative card among the documents for a new
            work-visa and work-pass application.
          </p>
          <p className="mt-3">
            Treat those examples as route checks, not as a promise that every
            employer or occupation is eligible. Confirm the current category,
            approval channel, forms, fees and timing with the responsible
            authority before setting a fixed deployment date.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <a className="underline" href="https://www.imi.gov.my/index.php/en/main-services/foreign-worker/">Malaysia Immigration foreign-worker guidance</a>
            <a className="underline" href="https://www.immigration.gov.bn/bahagian-pas-kerja/">Brunei Immigration work-pass documents</a>
            <a className="underline" href="https://www.oep.gov.bd/job-circulars">Bangladesh OEP official circulars</a>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#0B1F3A]">A worked example</h2>
          <p className="mt-3">
            Instead of writing “12 construction workers urgently,” write:
            “Eight general labourers and four welders for a construction
            worksite in [country], 40 hours per week, [pay and benefits],
            accommodation [provided/not provided], welders need [certificate or
            test], interviews requested during [date range], target start
            [month], destination approval [status].”
          </p>
          <p className="mt-3">
            This separates the roles that may need different screening,
            documentation or approval checks. Keep the example factual and
            replace every bracketed item before sending it.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#0B1F3A]">What happens next</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6">
            <li>Review the destination guide and identify the approval or quota questions that still need an official answer.</li>
            <li>Send the completed brief with only the documents needed for the first review. Use a secure channel for passports and personal records.</li>
            <li>Ask which Bangladesh-side recruitment channel applies. An official OEP job circular is a time-limited public notice and should not be treated as a private vacancy allocation.</li>
            <li>Confirm what is verified, what is proposed and what remains subject to government or employer approval before candidates are promised a start date.</li>
          </ul>
          <p className="mt-5">
            For a structured enquiry, use the{" "}
            <Link className="underline" href="/hire">employer hiring page</Link>
            {" "}or{" "}
            <Link className="underline" href="/contact">contact the team</Link>.
            Include the destination, roles, headcount and target timeline in your
            first message.
          </p>
        </section>

        <section className="border-t border-[#0B1F3A]/15 pt-6 text-sm leading-7 text-neutral-600">
          <h2 className="font-serif text-2xl text-[#0B1F3A]">Limits and official references</h2>
          <p className="mt-3">
            This checklist is general employer preparation guidance. It does
            not confirm a licence, quota, worker availability, recruitment
            agreement or approval. Official requirements and public openings can
            change after this page is updated.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li><a className="underline" href="https://www.oep.gov.bd/">Bangladesh Overseas Employment Platform</a></li>
            <li><a className="underline" href="https://www.imi.gov.my/index.php/en/main-services/foreign-worker/">Malaysian Immigration Department: Foreign Worker</a></li>
            <li><a className="underline" href="https://www.immigration.gov.bn/bahagian-pas-kerja/">Brunei Immigration Department: Work Pass Division</a></li>
          </ul>
        </section>
      </div>
    </article>
  );
}
