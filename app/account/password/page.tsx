import { updatePasswordAction } from "@/app/marketplace/actions";
import { requireMarketplaceUser } from "@/lib/marketplace-server";

export const metadata = { title: "Set a new password", robots: { index: false, follow: false } };

export default async function PasswordPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireMarketplaceUser("/account/password");
  const { error } = await searchParams;
  return (
    <div className="market-surface min-h-[65vh] px-5 py-16">
      <section className="market-panel mx-auto max-w-lg p-8">
        <h1 className="text-3xl">Set a new password</h1>
        <p className="market-muted mt-3">Use at least 10 characters.</p>
        {error && <p role="alert" className="market-status market-status-error mt-4">{error}</p>}
        <form action={updatePasswordAction} className="mt-6 grid gap-4">
          <label className="market-label">New password
            <input className="market-input" type="password" name="password" required minLength={10} maxLength={200} autoComplete="new-password" />
          </label>
          <label className="market-label">Confirm new password
            <input className="market-input" type="password" name="confirm_password" required minLength={10} maxLength={200} autoComplete="new-password" />
          </label>
          <button className="market-button">Save password</button>
        </form>
      </section>
    </div>
  );
}
