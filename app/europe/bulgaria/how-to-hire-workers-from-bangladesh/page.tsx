import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Hiring Workers from Bangladesh for Bulgaria: Employer Guide",
  description: "Learn who files Bulgaria’s single work and residence permit, when workers from Bangladesh apply for a Type D visa, and what documents to prepare.",
  path: "/europe/bulgaria/how-to-hire-workers-from-bangladesh",
});

const sources = [
  { label: "Bulgarian administrative register: Article 24i single permit", href: "https://iisda.government.bg/adm_services/services/service_provision/21815" },
  { label: "Bulgarian State Gazette: 1 December 2026 changes to Article 24i", href: "https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=247729" },
  { label: "Bulgarian State Gazette: amendments to the Foreigners Act", href: "https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=235575" },
  { label: "Bulgarian Ministry of Foreign Affairs: Type D visa documents", href: "https://www.mfa.bg/bg/5686" },
  { label: "Bulgarian Ministry of Foreign Affairs: information for Bangladesh", href: "https://www.mfa.bg/en/embassyinfo/bangladesh" },
  { label: "Bangladesh Overseas Employment Platform: recruitment and emigration steps", href: "https://www.oep.gov.bd/" },
];

export default function BulgariaHiringGuide() {
  return (
    <article className="mx-auto max-w-6xl px-6 pb-24 pt-14 lg:px-10 lg:pt-20">
      <div className="max-w-3xl"><Link href="/europe/bulgaria" className="text-link">← Bulgaria recruitment</Link><Link href="/europe/bulgaria/how-to-hire-workers-from-bangladesh/bg" hrefLang="bg" className="ml-6 text-link">Български</Link><p className="eyebrow mt-10 text-[#8A6420]">Employer guide · Bulgaria</p><h1 className="mt-4 font-serif text-4xl leading-tight text-[#0B1F3A] sm:text-5xl">How to hire workers from Bangladesh for Bulgaria</h1><p className="mt-6 text-lg leading-8 text-neutral-600">A practical starting point for employers considering overseas recruitment, from defining the job to understanding who handles the next steps.</p><p className="mt-5 text-sm text-neutral-500">Guidance updated 17 December 2026. Confirm the current requirements for each application.</p></div>
      <div className="mt-14 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
        <aside className="h-fit border-l border-[#0B1F3A]/15 pl-4 text-sm leading-8 text-neutral-600 lg:sticky lg:top-28"><p className="font-semibold text-[#0B1F3A]">In this guide</p><nav aria-label="On this page" className="mt-3 flex flex-col"><a href="#brief">Prepare a hiring brief</a><a href="#candidates">Find and assess candidates</a><a href="#permissions">Understand permissions</a><a href="#documents">Organize documents</a><a href="#responsibilities">Agree responsibilities</a><a href="#support">How we can help</a></nav></aside>
        <div className="min-w-0 max-w-3xl space-y-12 text-[15px] leading-8 text-neutral-700">
          <section id="brief"><h2 className="font-serif text-3xl text-[#0B1F3A]">1. Prepare a useful hiring brief</h2><p className="mt-4">Start with the work itself: job title, duties, worksite, number of workers, shifts and desired start date. Include proposed pay, working hours, overtime arrangements, accommodation and transport where applicable. Clear terms help candidates and employers assess the opportunity before interviews.</p><p className="mt-4">For welders, specify processes, materials, required experience and certificates. For sandblasters, describe the equipment, surfaces and safety requirements. For general workers, explain the tasks and working environment.</p></section>
          <section id="candidates" className="border-t border-[#0B1F3A]/10 pt-10"><h2 className="font-serif text-3xl text-[#0B1F3A]">2. Find and assess candidates</h2><p className="mt-4">Our Bangladesh network can discuss candidate sourcing against your brief. Agree how experience will be checked, who conducts interviews, and whether a practical trade test is needed. Ask to see relevant profiles and evidence of qualifications where available; requirements and availability vary by role.</p></section>
          <section id="permissions" className="border-t border-[#0B1F3A]/10 pt-10">
            <h2 className="font-serif text-3xl text-[#0B1F3A]">3. Who files the permit and visa</h2>
            <p className="mt-4">These steps cover employer-led hiring from Bangladesh under Bulgaria&apos;s Article 24i single residence and work permit. Confirm eligibility, occupation requirements and any workforce limits before filing. Seasonal work and the EU Blue Card follow separate procedures.</p>
            <ol className="mt-4 list-decimal space-y-3 pl-6">
              <li><strong>Employer filing.</strong> The Bulgarian employer or its authorised representative applies to Migration. Bulgaria&apos;s Employment Agency reviews access to the labour market.</li>
              <li><strong>Worker visa.</strong> After Migration sends a positive notice to the employer, the employer informs the worker. The worker has 20 days from the date Migration sends the notice to take steps to apply for a Type D visa. Bulgaria&apos;s foreign ministry lists New Delhi as the accredited mission for Bangladesh. Confirm the correct filing location, appointments and any travel requirements with the mission before setting dates.</li>
              <li><strong>After entry.</strong> Within 14 days of entering Bulgaria on the Type D visa, the worker and the employer or its representative attend Migration with the visa page and required insurance. Schedule work to start after the worker receives the residence document.</li>
            </ol>
            <p className="mt-4"><strong>Single-permit timeline.</strong> The <a className="text-link" href="https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=247729">amendment published on 1 December 2026</a> sets a 90-day period from filing for the Article 24i procedure, with an exceptional 30-day extension for factually or legally complex cases. It also gives applicants seven days to fix missing or irregular documents when the Employment Agency requests them. Track those notices and allow time for visa appointments, travel and issuance of the residence document before setting a start date.</p>
          </section>
          <section id="documents" className="border-t border-[#0B1F3A]/10 pt-10">
            <h2 className="font-serif text-3xl text-[#0B1F3A]">4. Organize the documents</h2>
            <p className="mt-4">For the Bulgarian filing, prepare the required employer declarations and reasons for hiring, the signed fixed-term contract with the occupation code, and the job description where it forms part of the contract.</p>
            <p className="mt-4">Confirm the worker&apos;s passport, criminal record certificate for the initial filing, relevant qualifications and experience, and any recognition required for a regulated profession. Check the requirements for accommodation, insurance, translations and legalization against the official checklist.</p>
            <div className="mt-6 rounded-xl bg-[#F0EDE4] p-6"><p className="font-semibold text-[#0B1F3A]">Plan for timing and costs</p><p className="mt-2">Agree who pays for processing, translations, travel and accommodation. Build the start date around permit issuance and confirmed appointments.</p></div>
          </section>
          <section id="responsibilities" className="border-t border-[#0B1F3A]/10 pt-10">
            <h2 className="font-serif text-3xl text-[#0B1F3A]">5. Agree who does what</h2>
            <p className="mt-4">For the Bangladesh side, prepare a signed job demand with the roles, headcount and employment terms. Confirm which Bangladesh mission verifies the employer and attests the demand or visa for the case. The Overseas Employment Platform also sets out worker registration, pre-departure orientation, medical checks and BMET emigration clearance.</p>
            <p className="mt-4">For agency-led hiring, verify the assigned Bangladesh agency&apos;s licence and agree who handles sourcing, screening, trade tests and documents before recruitment starts. The employer should confirm who has written authority to handle filings in Bulgaria.</p>
          </section>
          <section id="support" className="rounded-xl bg-[#0B1F3A] p-7 text-white sm:p-9"><h2 className="font-serif text-3xl">Discuss your hiring plan with us.</h2><p className="mt-4 text-white/75">Share your Bulgarian worksite, roles and headcount. We can discuss candidate availability, screening and the Bangladesh-side steps.</p><Link href="/contact" className="button-primary mt-6">Request candidate profiles <span aria-hidden="true">↗</span></Link></section>
          <section className="border-t border-[#0B1F3A]/10 pt-10"><h2 className="font-serif text-2xl text-[#0B1F3A]">Official sources</h2><p className="mt-3">Check these sources for the latest requirements and contact the relevant authority for your circumstances.</p><ul className="mt-4 space-y-3">{sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="text-link">{source.label} ↗</a></li>)}</ul></section>
        </div>
      </div>
    </article>
  );
}
