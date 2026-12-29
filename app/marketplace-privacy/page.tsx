import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Marketplace Privacy and Document Handling",
  description: "How Bangladesh Labour Supply uses worker profiles, employer applications and private CV files in its international recruitment marketplace.",
  alternates: { canonical: BRAND.websiteUrl + "/marketplace-privacy" },
};

export default async function MarketplacePrivacyPage({searchParams}:{searchParams:Promise<{lang?:string}>}) {
 if((await searchParams).lang==="bn")return <article lang="bn" className="market-panel mx-auto my-10 max-w-3xl space-y-5 p-6 leading-8">
 <h1 className="text-3xl">গোপনীয়তা ও নথির ব্যবহার</h1>
 <p>বাংলাদেশ লেবার সাপ্লাই নিয়োগের কাজে আপনার তথ্য ব্যবহার করে। নাম, ইমেইল, ফোন ও শহর ব্যক্তিগত থাকে। খসড়া এই ব্রাউজারে থাকে। সাত দিন পরিবর্তন না করলে পরের বার পাতা খুললে খসড়া মুছে যাবে। অন্যের ডিভাইসে খসড়া মুছুন। ভাষার পছন্দ এক বছর এই ব্রাউজারে রাখা হয়।</p>
 <p>আপনার সম্মতিতে অনুমোদিত নিয়োগকর্তারা পেশা, অভিজ্ঞতা, দক্ষতা, ভাষা, গন্তব্য ও কাজের বিবরণ দেখতে পারবেন। চাকরিতে আবেদন করলে সংশ্লিষ্ট নিয়োগকর্তা আপনার দক্ষতার প্রোফাইল ও আবেদনের বার্তা দেখবেন। এতে যোগাযোগের তথ্য লিখবেন না।</p>
 <p>আলাদা অনুমতি দিলে সবাই প্রার্থী কোড, অভিজ্ঞতার বছর এবং তালিকাভুক্ত পেশা, দক্ষতা ও ভাষা দেখতে পারবেন। প্রোফাইল সেটিংসে তথ্য বদলাতে ও অনুমতি ফিরিয়ে নিতে পারবেন। পরিচয়ের অনুরোধ গ্রহণ বা প্রত্যাখ্যান করা আপনার সিদ্ধান্ত। সম্মতি পেলে আমাদের দল যোগাযোগের ব্যবস্থা করবে।</p>
 <p>সিভি ব্যক্তিগতভাবে রাখা হয়। শুধু অনুমোদিত প্রশাসকরা নিয়োগের কাজে এটি দেখতে পারেন। আপনি সিভি মুছতে পারেন। পাসপোর্ট, জাতীয় পরিচয়পত্র বা ব্যাংকের নথি দেবেন না।</p>
 <p>নিয়োগের প্রমাণপত্র শুধু সংশ্লিষ্ট নিয়োগকর্তা ও অনুমোদিত পর্যালোচকরা দেখতে পারেন। আমরা সম্মতির তারিখ, নীতির সংস্করণ ও যাচাইয়ের সিদ্ধান্ত সংরক্ষণ করি। প্রতিষ্ঠানের তথ্য যাচাই ও অ্যাকাউন্ট পরিচালনায় ব্যবহৃত হয়। চালু বিজ্ঞাপনে প্রতিষ্ঠানের নাম, পদ, কর্মস্থল, বেতন, দায়িত্ব, যোগ্যতা, সুবিধা ও শেষ তারিখ প্রকাশিত হয়। সঠিক তথ্য দেওয়ার দায় নিয়োগকর্তার।</p>
 <p>সেবা পরিচালনা ও সমস্যা সমাধানের জন্য প্রয়োজনীয় রেকর্ড রাখা হয়। তথ্য সংশোধন বা অ্যাকাউন্ট বন্ধ করতে লিখুন <a className="market-link" href={"mailto:"+BRAND.email}>{BRAND.email}</a>।</p>
 <a className="market-link" href="/marketplace-privacy">English</a></article>;

  return (
    <div className="market-surface min-h-[60vh] px-5 py-10 sm:px-8 sm:py-14">
      <article className="market-panel mx-auto max-w-4xl p-6 sm:p-10">
        <p className="market-kicker">International marketplace</p>
        <h1 className="mt-2 text-4xl text-[#0b1f3a]">Privacy and document handling</h1>
        <p className="market-muted mt-4 leading-7">This page explains the information used by the international recruitment marketplace operated by Bangladesh Labour Supply. Contact <a className="market-link" href={"mailto:" + BRAND.email}>{BRAND.email}</a> if you have a question, want to correct information or want help closing your account.</p>
        <section className="mt-8">
          <h2 className="text-2xl text-[#0b1f3a]">Information workers provide</h2>
          <p className="market-muted mt-2 leading-7">Account email, name, phone number and city are kept in private account records. A separate skills profile can include roles, experience, skills, languages, destination preferences and a short work summary. Portfolio drafts are stored in this browser and expire after seven days of inactivity when reopened. Clear drafts on shared devices. With separate permission, anyone can see a candidate code, years of experience and matching standard labels for roles, skills and languages. Withdraw public visibility in profile settings. Workers choose whether that profile appears to approved employers. A worker who applies to a job shares the skills profile and any application note with that job&apos;s employer. Do not add phone numbers or email addresses to the profile or application note; the form checks for this before saving.</p>
        </section>
        <section className="mt-7">
          <h2 className="text-2xl text-[#0b1f3a]">CV files</h2>
          <p className="market-muted mt-2 leading-7">CVs are stored in a private file area. Employers cannot browse or download them through the marketplace. Authorized team administrators can access files to assist with recruitment. Please do not upload passports, national IDs, bank account records or other sensitive identity documents.</p>
        </section>
        <section className="mt-7">
          <h2 className="text-2xl text-[#0b1f3a]">Employer information and job posts</h2>
          <p className="market-muted mt-2 leading-7">Supporting documents are private to the employer account and authorised reviewers. We record the version and date of employer acknowledgements and keep review decisions for recruitment oversight. Employer company information is used to operate the account and review business access. Job title, employer name, work location, role description, pay information provided by the employer, requirements, benefits and closing date are public when a vacancy is open. Employers are responsible for publishing accurate job terms.</p>
        </section>
        <section className="mt-7">
          <h2 className="text-2xl text-[#0b1f3a]">Introductions and consent</h2>
          <p className="market-muted mt-2 leading-7">Employers can request an introduction to a worker profile. The worker can accept or decline whether our team may contact them about it. The marketplace does not expose worker contact details to employers; the recruitment team coordinates the introduction.</p>
        </section>
        <section className="mt-7">
          <h2 className="text-2xl text-[#0b1f3a]">Access, updates and retention</h2>
          <p className="market-muted mt-2 leading-7">Users can update worker skills and employer details, choose whether a worker profile is discoverable and remove uploaded CVs. Contact our team to request account closure or a correction. We retain records needed to operate or resolve recruitment requests.</p>
        </section>
        <p className="mt-8 border-t border-[#0b1f3a]/10 pt-5 text-xs leading-5 text-[#68737d]">This notice describes current marketplace behavior and is not legal advice. We will update it if our data uses or access controls change.</p>
      </article>
    </div>
  );
}
