"use client";

import Link from "next/link";
import { useState } from "react";
import { uploadRegister } from "./action";

export default function RegisterUpload() {
  const [result, setResult] = useState<Awaited<ReturnType<typeof uploadRegister>>>();
  const [busy, setBusy] = useState(false);
  const report = result?.report;
  const canSave = report && report.ready > 0 && !report.blocked.length && !report.saved;
  return (
    <main className="mx-auto max-w-3xl space-y-5 p-6 text-sm text-slate-800">
      <Link href="/list/students" className="text-blue-700">← Students</Link>
      <h1 className="text-2xl font-bold">Import school register</h1>
      <p>New admissions only. To promote a returning student, edit their existing profile. Uploading a new session here can create a second account record. Original and current class, session and roll matches are skipped.</p>
      <p>English medium headings: Class LKG, Class UKG, Class 1E through Class 10E.
        Include the session, e.g. Class 2E 2026-2027. Check the preview before saving.
        Plain numbers such as Class 2 refer to Hindi medium.</p>
      <form className="space-y-4 rounded-xl border bg-white p-5" onSubmit={async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        if (canSave && result?.digest) form.set("confirm", result.digest);
        setBusy(true);
        try { setResult(await uploadRegister(form)); }
        catch { setResult({ error: "Connection lost. Preview again to check saved records." }); }
        finally { setBusy(false); }
      }}>
        <input required type="file" accept=".xlsx" name="register" disabled={busy}
          className="block max-w-full file:mr-3 file:rounded file:bg-slate-100 file:p-2"
          onChange={() => setResult(undefined)} />
        <div aria-live="polite">
          {result?.error && <p className="text-red-700">{result.error}</p>}
          {report && <>
            {report.saved > 0 && <p className="font-bold text-green-800">Saved {report.saved} students.</p>}
            <p>{report.total} rows · {report.existing} already registered · {report.ready} eligible in this batch</p>
            <div className="my-3 flex flex-wrap gap-2">
              {Object.entries(report.groups).map(([name, count]) =>
                <span className="rounded bg-blue-50 p-2" key={name}>Class {name} · {count}</span>)}
            </div>
            <p>Blank, unnamed, invalid or duplicate rolls are skipped. Missing or unclear details stay empty. Expand each item for Excel row numbers.</p>
            {Object.entries(report.issues).map(([reason, rows]) => (
              <details className="my-1" key={reason}>
                <summary className="cursor-pointer font-semibold">{reason} ({rows.length})</summary>
                <p>{rows.join(", ")}</p>
              </details>
            ))}
            {!!report.blocked.length && <p className="text-red-700">Check grade or capacity for classes {report.blocked.join(", ")} before saving.</p>}
          </>}
        </div>
        {canSave && <label className="block"><input required type="checkbox" /> I checked the sessions and classes. Create missing classes with capacity equal to their imported count. No login accounts will be created.</label>}
        <button disabled={busy} className="rounded bg-blue-700 px-4 py-3 font-semibold text-white disabled:opacity-50">
          {busy ? "Processing…" : canSave ? "Confirm import" : "Preview register"}
        </button>
      </form>
    </main>
  );
}
