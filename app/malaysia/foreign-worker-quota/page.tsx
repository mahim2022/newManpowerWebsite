import Link from "next/link";
import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { SectionWrapper } from "@/components/SectionWrapper";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Foreign Worker Quota in Malaysia | Application Guide",
  description:
    "Check Malaysia’s Section 60K approval, FWCMS eQuota steps and the documents employers need before recruiting workers from Bangladesh.",
  path: "/malaysia/foreign-worker-quota",
  keywords: [
    "Malaysia foreign worker quota",
    "foreign worker quota for employers in Malaysia",
    "apply for foreign worker quota in Malaysia",
    "quota application for workers in Malaysia",
    "hire foreign workers in Malaysia",
    "Malaysia manpower quota",
    "Malaysia recruitment quota",
    "employer quota application for foreign workers",
  ],
});

const quotaProcess = [
  {
    step: "01",
    title: "Check sector eligibility",
    detail: "Confirm the sector, subsector, worksite, job, headcount and intake window. Check whether local vacancy advertising on MYFutureJobs applies.",
  },
  {
    step: "02",
    title: "Obtain Section 60K prior approval",
    detail: "The employer applies through the Foreign Workers Centralized Management System (FWCMS) for approval from the Department of Labour Peninsular Malaysia (JTKSM) under Section 60K of the Employment Act 1955.",
  },
  {
    step: "03",
    title: "Apply for the quota in eQuota",
    detail: "After Section 60K approval, apply through the FWCMS eQuota module. Confirm the approved sector, headcount, validity and permitted source country and recruitment channel before sourcing.",
  },
  {
    step: "04",
    title: "Check Bangladesh paperwork",
    detail: "Use the permitted channel and confirm the current demand-attestation checklist with the Bangladesh High Commission in Kuala Lumpur. Prepare the signed job order or demand letter, employment contract and any required agency authorisation. Check worker eligibility, medical screening and BMET emigration clearance.",
  },
  {
    step: "05",
    title: "Complete visa and work-pass steps",
    detail: "Workers need a Visa With Reference (VDR) and entry visa before travelling. Arrange the FOMEMA medical examination within 30 days of arrival. Immigration issues the Visit Pass (Temporary Employment) after the worker is certified fit.",
  },
];

const documentChecklist = [
  "Company registration and authority for the company representative",
  "Sector-specific licences and supporting records for the worksite",
  "Job descriptions, headcount, pay and accommodation details",
  "Employer undertaking and local vacancy advertising evidence where required",
  "Section 60K decision and quota approval details before recruitment begins",
];

const employerSources = [
  { label: "JTKSM foreign worker guidance", href: "https://jtksm.gov.my/en/frequently-asked-questions/foreign-workers-employment/foreign-workers-employment" },
  { label: "FWCMS employer guides and checklists", href: "https://fwcms.com.my/downloads-tutorials" },
  { label: "Bangladesh High Commission in Kuala Lumpur", href: "https://www.bdhckl.gov.bd/downloads/" },
  { label: "Bangladesh Overseas Employment Platform", href: "https://www.oep.gov.bd/" },
  { label: "Malaysia Immigration foreign worker guidance", href: "https://www.imi.gov.my/index.php/en/main-services/foreign-worker/" },
];

const faqItems = [
  {
    question: "Is Section 60K approval enough to recruit workers from Bangladesh?",
    answer:
      "The employer also needs the applicable quota approval and must confirm that it allows recruitment from Bangladesh through the intended channel. Worker eligibility and visa and work-pass requirements apply separately.",
  },
  {
    question: "How do I check whether my sector can apply?",
    answer:
      "Check the current intake and requirements for your precise sector, subsector and worksite. Sabah and Sarawak use separate state procedures.",
  },
  {
    question: "Do employers need an agency to help with quota application?",
    answer:
      "The Malaysian employer is responsible for securing the approvals. If you engage an agency, confirm which channel your approval allows and check the agency’s authorisation and scope.",
  },
  {
    question: "What documents are usually needed?",
    answer:
      "Common requirements include business registration records, hiring requirement details, worker category information, and supporting forms or documentation used during the recruitment process.",
  },
  {
    question: "Does Malaysia’s source-country list confirm my company can hire from Bangladesh?",
    answer:
      "Malaysia Immigration lists Bangladesh as a source country. Confirm that your specific employer approval, sector and recruitment channel permit hiring from Bangladesh before you commit to workers or start dates.",
  },
];

export default function ForeignWorkerQuotaPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Malaysia", path: "/malaysia" },
    { name: "Foreign Worker Quota", path: "/malaysia/foreign-worker-quota" },
  ]);
  const faqSchema = buildFaqSchema(faqItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <SectionWrapper
        eyebrow="Employer guide"
        title="Malaysia Foreign Worker Quota Application for Employers"
        titleAs="h1"
        subtitle="The approvals and documents employers in Peninsular Malaysia need before recruiting workers from Bangladesh."
        spacing="lead"
      >
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-sm border border-[#0B1F3A]/10 bg-white p-8 shadow-[0_18px_40px_rgba(11,31,58,0.06)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">Employer quota guide</p>
            <p className="mt-5 text-base leading-8 text-neutral-700">
              Start by checking your sector and intake window. Obtain Section 60K prior approval, then apply for a quota through eQuota. Before sourcing, confirm that the approval covers your headcount and permits recruitment from Bangladesh through your intended channel.
            </p>
            <p className="mt-4 text-neutral-700">Planning Employment Pass or Professional Visit Pass positions? See the separate <a className="underline" href="/news/malaysia-esd-expatriate-projections-2027">2027 ESD projection dates and year-end deadline</a>.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                Discuss your hiring requirement
              </a>
              <a
                href="/malaysia/how-to-hire-workers-from-bangladesh"
                className="inline-flex items-center justify-center rounded-sm border border-[#0B1F3A]/20 px-6 py-3 text-sm font-medium text-[#0B1F3A] transition-all duration-200 hover:-translate-y-0.5"
              >
                See hiring guide
              </a>
            </div>
          </article>

          <article className="rounded-sm border border-[#0B1F3A]/10 bg-[#0B1F3A] p-8 text-white shadow-[0_18px_40px_rgba(11,31,58,0.10)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">What this page covers</p>
            <ul className="mt-5 space-y-3 text-sm text-white/90">
              <li>• Sector eligibility and intake checks</li>
              <li>• Section 60K prior approval and eQuota</li>
              <li>• Employer paperwork and approvals</li>
              <li>• Bangladesh paperwork and work passes</li>
            </ul>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper
        title="Check your sector, quota and Bangladesh recruitment channel"
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {quotaProcess.map((item) => (
            <article key={item.step} className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">{item.step}</p>
              <h3 className="mt-4 font-serif text-2xl text-[#0B1F3A]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-700">{item.detail}</p>
              {item.step === "04" && (
                <Link className="mt-3 inline-block text-sm font-medium underline" href="/guides/malaysia-demand-letter-bangladesh-workers">
                  Check the demand letter against your approval and contract
                </Link>
              )}
            </article>
          ))}
        </div>
        <h3 className="mt-8 font-serif text-xl text-[#0B1F3A]">Official guidance and checklists</h3>
        <ul className="mt-3 space-y-2 text-sm text-[#0B1F3A]">
          {employerSources.map((source) => (
            <li key={source.href}>
              <a href={source.href} className="underline underline-offset-4">{source.label}</a>
            </li>
          ))}
        </ul>
      </SectionWrapper>

      <SectionWrapper
        eyebrow="Employer checklist"
        title="Documents and details employers usually prepare"
      >
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-sm border border-[#0B1F3A]/10 bg-[#0B1F3A] p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">Prepared in advance</p>
            <ul className="mt-5 space-y-3 text-sm text-white/90">
              <li>• Company registration and operational details</li>
              <li>• Manpower requirement summary</li>
              <li>• Role and worker category clarity</li>
              <li>• Supporting paperwork and business records</li>
            </ul>
          </article>

          <div className="space-y-4">
            {documentChecklist.map((item, index) => (
              <article key={item} className="flex gap-4 rounded-sm border border-[#0B1F3A]/10 bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#0B1F3A] text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <p className="text-base leading-7 text-neutral-700">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper
        eyebrow="FAQ"
        title="Frequently asked questions from Malaysian employers"
      >
        <div className="space-y-4">
          {faqItems.map((item) => (
            <article key={item.question} className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6">
              <h3 className="text-lg font-semibold text-[#0B1F3A]">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-700">{item.answer}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        eyebrow="Related pages"
        title="More relevant Malaysia hiring resources"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">Guide</p>
            <h3 className="mt-4 font-serif text-2xl text-[#0B1F3A]">How to hire workers from Bangladesh</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-700">A practical employer guide to sourcing and screening workers for Malaysia.</p>
            <a href="/malaysia/how-to-hire-workers-from-bangladesh" className="mt-4 inline-block text-sm font-semibold text-[#0B1F3A] underline underline-offset-4">Read guide</a>
          </article>
          <article className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">Process</p>
            <h3 className="mt-4 font-serif text-2xl text-[#0B1F3A]">Recruitment process</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-700">Understand the staged workflow from requirement review to deployment support.</p>
            <a href="/malaysia/recruitment-process" className="mt-4 inline-block text-sm font-semibold text-[#0B1F3A] underline underline-offset-4">View process</a>
          </article>
          <article className="rounded-sm border border-[#0B1F3A]/10 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A969]">Categories</p>
            <h3 className="mt-4 font-serif text-2xl text-[#0B1F3A]">Worker categories</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-700">Explore the main worker groups employers typically source for Malaysian roles.</p>
            <a href="/malaysia/worker-categories" className="mt-4 inline-block text-sm font-semibold text-[#0B1F3A] underline underline-offset-4">Browse categories</a>
          </article>
        </div>
      </SectionWrapper>

      <CTASection
        title="Need help with quota-based hiring for Malaysia?"
        description="Share your sector, worksite, roles, headcount and approval status so we can discuss your hiring requirement and the applicable next steps."
      />
    </>
  );
}
