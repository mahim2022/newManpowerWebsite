import { cookies } from "next/headers";
export async function workerBangla(lang?: string, fallback = true) {
  if (lang === "en" || lang === "bn") return lang === "bn";
  const choice = (await cookies()).get("worker-language")?.value;
  return choice ? choice === "bn" : fallback;
}

const errors = new Map(
  Object.entries({
    "Enter your name and accept the privacy notice.":
      "নাম লিখুন এবং গোপনীয়তার নোটিশে সম্মতি দিন।",
    "Email link unavailable. Check the address or try again in a few minutes.":
      "লিংক পাঠানো যায়নি। ইমেইল ঠিকানা দেখুন অথবা কিছুক্ষণ পর আবার চেষ্টা করুন।",
    "Choose a trade, skills and visibility consent.":
      "পেশা ও দক্ষতা বেছে নিন এবং প্রোফাইল দেখানোর সম্মতি দিন।",
    "Could not publish. Check your worker account and review any recent profile changes.":
      "প্রকাশ করা যায়নি। কর্মী অ্যাকাউন্ট ও সাম্প্রতিক পরিবর্তনগুলো দেখে আবার চেষ্টা করুন।",
    "Enter a valid email address.": "সঠিক ইমেইল ঠিকানা লিখুন।",
    "Use a password with at least 10 characters.":
      "পাসওয়ার্ড অন্তত ১০ অক্ষরের হতে হবে।",
    "Enter your full name.": "পুরো নাম লিখুন।",
    "Too many attempts. Wait a few minutes before trying again.":
      "কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন।",
    "We couldn't create this account. Check the details or sign in if you already registered.":
      "অ্যাকাউন্ট তৈরি হয়নি। তথ্য যাচাই করুন। আগে নিবন্ধন করলে সাইন ইন করুন।",
    "Confirm your email before signing in. Check your spam folder too.":
      "সাইন ইনের আগে ইমেইল যাচাই করুন। স্প্যাম ফোল্ডারও দেখুন।",
    "Email or password not recognized. If you just registered, confirm your email first.":
      "ইমেইল বা পাসওয়ার্ড মেলেনি। নতুন অ্যাকাউন্ট হলে আগে ইমেইল যাচাই করুন।",
    "Enter your name.": "নাম লিখুন।",
    "Keep email addresses and phone numbers in the private contact fields, not the skills profile.":
      "দক্ষতার বিবরণে ফোন বা ইমেইল দেবেন না। ব্যক্তিগত তথ্যের ঘরে লিখুন।",
    "Opt in to the worker directory only after checking the separate profile visibility consent.":
      "তালিকায় প্রোফাইল রাখতে আগে দেখানোর সম্মতিতে টিক দিন।",
    "Please wait a few minutes before requesting another link.":
      "আবার লিংক চাওয়ার আগে কয়েক মিনিট অপেক্ষা করুন।",
    "Sign in to continue.": "এগিয়ে যেতে সাইন ইন করুন।",
    "The sign-in link could not be verified. Request a fresh link or sign in.":
      "লিংক যাচাই করা যায়নি। নতুন লিংক নিন অথবা সাইন ইন করুন।",
  }),
);
export function workerMessage(message: string, bangla: boolean) {
  return bangla
    ? (errors.get(message) ?? "অনুরোধ সম্পন্ন হয়নি। তথ্য যাচাই করে আবার চেষ্টা করুন।")
    : message;
}
