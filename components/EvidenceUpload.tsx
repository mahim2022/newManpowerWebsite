"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";
export default function EvidenceUpload({ id }: { id: string }) {
  const [msg, set] = useState(""),
    [busy, lock] = useState(false);
  const router = useRouter();
  return (
    <form
      className="market-panel grid gap-4 p-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const el = e.currentTarget;
        const data = new FormData(el);
        lock(true);
        let count = 0;
        try {
          const db = createClient();
          const {
            data: { user },
          } = await db.auth.getUser();
          if (!user) throw Error("Please sign in again.");
          for (const file of data.getAll("files")) {
            if (
              !(file instanceof File) ||
              !file.size ||
              file.size > 10485760 ||
              !/\.(pdf|docx|jpe?g|png)$/i.test(file.name)
            )
              throw Error("Choose a PDF, DOCX, JPG or PNG up to 10 MB.");
            const path =
              user.id +
              "/" +
              crypto.randomUUID() +
              "." +
              file.name.split(".").pop()?.toLowerCase();
            const bucket = db.storage.from("recruitment-evidence");
            const { error } = await bucket.upload(path, file, {
              cacheControl: "0",
            });
            if (error)
              throw Error("Upload failed. Check file format and connection.");
            const result = await db.rpc("review_vacancy", {
              cid: id,
              op: "attach",
              args: {
                path,
                filename: file.name,
                kind: data.get("kind"),
                expiry: data.get("expiry"),
              },
            });
            if (result.error) {
              await bucket.remove([path]);
              throw Error(
                "Could not attach document. Check the case status and try again.",
              );
            }
            count++;
          }
          el.reset();
          set(count + " file(s) attached privately.");
        } catch (error) {
          set(
            count +
              " attached. " +
              (error instanceof Error ? error.message : "Upload failed"),
          );
        } finally {
          lock(false);
          router.refresh();
        }
      }}
    >
      <h2 className="text-2xl">Attach supporting documents</h2>
      <p>
        Demand letter and company registration are required. Attach hiring
        approvals, quota letters, contracts, powers of attorney, Bangladesh
        clearances and mission attestations where applicable. Use separate
        uploads for different types or expiry dates. Do not upload workers’
        identity documents.
      </p>
      <label className="market-label">
        Document type
        <select name="kind" className="market-input">
          {[
            "Demand letter",
            "Company registration",
            "Hiring approval or quota",
            "Power of attorney",
            "Employment contract",
            "Bangladesh clearance",
            "Mission attestation",
            "Other",
          ].map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <label className="market-label">
        Expiry date if applicable
        <input type="date" name="expiry" className="market-input" />
      </label>
      <label className="market-label">
        PDF, DOCX, JPG or PNG · 10 MB each
        <input
          required
          multiple
          name="files"
          type="file"
          accept=".pdf,.docx,image/jpeg,image/png"
          className="market-input"
        />
      </label>
      <button className="market-button" disabled={busy}>
        {busy ? "Uploading…" : "Attach files"}
      </button>
      <p role="status">{msg}</p>
    </form>
  );
}
