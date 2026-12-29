import { reviewAction } from "@/app/verification/actions";
export const version = "2026-12-v1";
export default function EmployerTerms({candidate=""}:{candidate?:string}) {
  return (
    <section className="market-panel mx-auto my-8 max-w-3xl space-y-5 p-6 leading-7 sm:p-10">
      <p className="market-kicker">Employer responsibilities · {version}</p>
      <h1 className="text-3xl">Recruiting workers from Bangladesh</h1>
      <p>
        Before recruiting, obtain and maintain all applicable government
        authorisations in the destination country. Work with the licensed
        recruiting agency to secure the approvals, attestations and emigration
        clearances required by the Government of Bangladesh at each stage. Do
        not proceed beyond a stage until its requirements have been met.
      </p>
      <p>
        Provide genuine, current documents and accurate terms of employment.
        Notify us promptly if any terms, authorisations or hiring needs change.
        Marketplace review does not confer government approval.
      </p>
      <p className="rounded-lg bg-amber-50 p-4">
        <strong>No advance payments.</strong> Neither you nor anyone acting on
        your behalf may request or collect an advance payment, deposit,
        recruitment fee or other financial contribution from an applicant, a
        worker, Bangladesh Labour Supply or any of our recruitment partners as a
        condition of recruitment or employment.
      </p>
      <p>
        We may withhold publication, suspend vacancies or end recruitment
        cooperation if information is misleading, required approvals are missing
        or these conditions are breached.
      </p>
      <form action={reviewAction} className="grid gap-4"><input type="hidden" name="candidate" value={candidate}/>
        <input type="hidden" name="version" value={version} />
        <label>
          <input type="checkbox" required /> I acknowledge and agree to these
          recruitment requirements on behalf of my organisation.
        </label>
        <button name="op" value="accept" className="market-button">
          Continue to employer dashboard
        </button>
      </form>
    </section>
  );
}
