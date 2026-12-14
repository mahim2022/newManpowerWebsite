import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { EmployerBriefLink } from "@/components/EmployerBriefLink";
import { SectionWrapper } from "@/components/SectionWrapper";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "How to Hire Workers from Bangladesh for Brunei",
  description: "A practical guide for Brunei employers hiring Bangladeshi workers: agency coordination, demand letters, labour approval and deployment.",
  path: "/brunei/how-to-hire-workers-from-bangladesh",
});

const steps = [
  ["Define your requirement", "List the job titles, number of workers, duties, location, skills, salary, accommodation and other employment terms. Confirm that each occupation is suitable for your business and any required qualifications."],
  ["Advertise locally first", "BusinessBN says employers must advertise vacancies on JobCentre Brunei for at least two weeks before applying for a foreign worker licence. If local candidates apply, employers have additional time to assess them. Check the current requirements with JobCentre Brunei and your employment agency."],
  ["Work with a licensed Brunei employment agency", "The published Bangladesh High Commission process begins with the employer contacting a licensed Brunei employment agency. Confirm the agency’s current licence and its arrangements with BOESL before proceeding."],
  ["Prepare and attest the demand letter", "The Brunei agency prepares the demand letter for the employer and submits it to the Bangladesh High Commission for attestation. The agency sends the attested demand letter and employment contract to BOESL under the published process."],
  ["Recruit and select", "BOESL advertises the positions, receives applications and arranges selection with the employer. Selected workers undergo the required medical and other checks. Role-specific qualifications and availability must be confirmed for each request."],
  ["Obtain approvals and arrange arrival", "Brunei’s labour department says foreign worker licence applications are made online through the National Labour Management System (NLMS). Employers register in NLMS and obtain JobCentre confirmation; the department says new applications for workers outside Brunei are made by a licensed employment agency. The process also includes immigration requirements and Bangladesh pre-departure formalities. Approval is at the authorities’ discretion. Confirm current requirements, fees and timing with the agency and authorities before making commitments."],
];

export default function BruneiHiringGuide() {
  const breadcrumb = buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Brunei hiring guide", path: "/brunei/how-to-hire-workers-from-bangladesh" }]);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <SectionWrapper eyebrow="Brunei employer guide" title="How to hire workers from Bangladesh for Brunei" titleAs="h1" subtitle="Understand the official recruitment route, prepare your hiring requirement and discuss your workforce needs with Bangladesh Labour Supply." spacing="lead">
      <div className="rounded-sm border border-[#0B1F3A]/10 bg-white p-7 text-base leading-8 text-neutral-700">
        <p>Hiring construction workers for a Brunei project? List general labourers, masons and welders separately in your <a className="underline" href="#employer-brief">employer brief</a>, with duties and headcount for each trade. Ask your licensed Brunei employment agency which documents it needs for the demand letter.</p>
        <p className="mt-4">BOESL describes itself as the Bangladesh-side sending agency for Brunei under the government arrangement. The published process involves a licensed Brunei employment agency and the Bangladesh High Commission. We do not claim to represent BOESL or guarantee approvals.</p>
      </div>
    </SectionWrapper>
    <SectionWrapper eyebrow="Employer checklist" title="The recruitment process">
      <ol className="space-y-4">{steps.map(([title, body], index) => <li key={title} className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6"><h3 className="font-serif text-2xl text-[#0B1F3A]">{index + 1}. {title}</h3><p className="mt-3 leading-7 text-neutral-700">{body}</p></li>)}</ol>
    </SectionWrapper>
    <SectionWrapper id="employer-brief" eyebrow="Get ready" title="What to send with your enquiry" spacing="compact">
      <p className="max-w-3xl leading-8 text-neutral-700">Tell us your company name, location in Brunei, job titles, headcount, required experience, proposed pay and benefits, and whether you have already appointed a licensed Brunei employment agency. We can discuss your requirements and the applicable process. Any specific service or arrangement will need to be confirmed for your case.</p>
      <EmployerBriefLink destination="Brunei" />
      <p className="mt-5 leading-8 text-neutral-700">Read the <Link className="underline" href="/news/brunei-bangladesh-recruitment-november-2026">November 2026 Brunei recruitment update</Link> for examples of official vacancies. Those time-limited notices are separate from a new employer request.</p>
    </SectionWrapper>
    <SectionWrapper eyebrow="Official references" title="Check the latest requirements" spacing="compact">
      <ul className="space-y-4 leading-7 text-neutral-700">
        <li><a className="underline" href="https://bandarseribegawan.mofa.gov.bd/pages/press-releases/%E0%A7%A7%E0%A7%A9-%E0%A6%9C%E0%A7%81%E0%A6%B2%E0%A6%BE%E0%A6%87-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%AC-%E0%A6%A4%E0%A6%BE%E0%A6%B0%E0%A6%BF%E0%A6%96%E0%A7%87%E0%A6%B0-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%B8-%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%AA%E0%A7%8D%E0%A6%A4%E0%A6%BF-cb9gu7-6a54a9211f8fc97be14b262b">Bangladesh High Commission: official Brunei recruitment route</a></li>
        <li><a className="underline" href="https://www.jtmp.gov.bn/lesen-pekerja-asing/">Brunei labour department: foreign worker licence and NLMS guidance</a></li>
        <li><a className="underline" href="https://www.business.gov.bn/employing-workers/">BusinessBN: local advertising and foreign worker licensing</a></li>
        <li><a className="underline" href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-boesl/2026/6/5651c1ae-8b4a-4ab9-8dce-0472670b31aa.pdf">BOESL annual report 2024–25: Brunei recruitment arrangement</a></li>
      </ul><p className="mt-5 text-sm text-neutral-600">Reviewed 26 November 2026. Official requirements can change; confirm the current procedure with the responsible authorities.</p>
    </SectionWrapper>
    <CTASection title="Discuss your Brunei hiring requirement" description="Share the roles and number of workers you need. Our team can discuss your enquiry and the applicable recruitment route." />
  </>;
}
