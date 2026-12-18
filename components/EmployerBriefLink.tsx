import { BRAND } from "@/lib/constants";

type EmployerBriefLinkProps = {
  destination: "Malaysia" | "Brunei";
};

export function EmployerBriefLink({ destination }: EmployerBriefLinkProps) {
  const subject = `Employer enquiry: hiring workers from Bangladesh for ${destination}`;
  const brief = [
    `Hello, we are planning to hire workers from Bangladesh for ${destination}.`,
    "",
    "Company and contact person: ",
    "Sector and worksite: ",
    "Job titles and number of workers per role: ",
    "Duties, experience and trade skills: ",
    "Pay, shifts and accommodation: ",
    "Preferred start date: ",
    destination === "Malaysia"
      ? "Employer approval and quota status, if known: "
      : "Licensed Brunei employment agency, if appointed: ",
    "",
    "Please advise which steps and documents apply to our request.",
  ].join("\r\n");

  return (
    <a
      className="text-link mt-3 underline"
      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`}
    >
      Open a {destination} hiring brief in email <span aria-hidden="true">↗</span>
    </a>
  );
}
