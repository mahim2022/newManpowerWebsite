"use client";

import { useState, type ReactNode } from "react";

export function JobFilters({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <aside className="market-panel h-fit p-4 lg:p-5">
      <h2 className="hidden text-xl text-[#0b1f3a] lg:block">{label}</h2>
      <button type="button" className="flex min-h-11 w-full items-center justify-between font-semibold text-[#0b1f3a] lg:hidden"
        aria-expanded={open} aria-controls="job-filters" onClick={() => setOpen(!open)}>
        {label}<span aria-hidden="true" className="text-xl">{open ? "−" : "+"}</span>
      </button>
      <div id="job-filters" className={open ? "" : "hidden lg:block"}>{children}</div>
    </aside>
  );
}
