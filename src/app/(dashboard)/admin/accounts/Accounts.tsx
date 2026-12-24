"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { issueLogins } from "./actions";

type Row = { roll: string; group: string; linked: boolean };

export default function Accounts({ rows, enabled }: { rows: Row[]; enabled: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [slips, setSlips] = useState<Awaited<ReturnType<typeof issueLogins>>>([]);
  const [error, setError] = useState(false);
  const visible = rows.filter(r => r.roll.includes(query.trim()));
  const pending = visible.filter(r => !r.linked);
  const locked = busy || !!slips.length || !enabled;

  async function issue(rolls: string[], mode: "create" | "reset") {
    if (locked || !window.confirm(mode === "reset" ?
      "Reset " + rolls[0] + " and sign out existing sessions?" :
      "Create student accounts for " + rolls.join(", ") + "?")) return;
    setBusy(true);
    setError(false);
    try {
      setSlips(await issueLogins(rolls, mode));
      setChosen([]);
    } catch { setError(true); }
    finally { setBusy(false); router.refresh(); }
  }

  return (
    <section className="space-y-4 text-sm">
      <p>Choose two students for the first sign-in check. Issue up to ten at a time after testing. Give each password privately to the correct student.</p>
      {error && <p role="alert">Check account status before retrying. Reset any linked account whose password was lost.</p>}
      {!!slips.length && <div className="space-y-3 rounded border bg-white p-4">
        <strong>Temporary passwords · shown once</strong>
        {slips.map(s => <p key={s.roll}>{s.roll} · <code>{s.password ?? s.error}</code></p>)}
        <button className="rounded bg-slate-800 p-2 text-white" onClick={() => setSlips([])}>Clear passwords</button>
      </div>}
      <div className="flex flex-wrap items-center gap-3">
        <input className="rounded border bg-white p-2" aria-label="Roll number" placeholder="Find roll number" value={query}
          onChange={e => { setQuery(e.target.value); setChosen([]); }} />
        <span>{pending.length} pending of {visible.length}</span>
        <button disabled={locked} onClick={() => setChosen(pending.slice(0, 10).map(s => s.roll))}>Select next 10</button>
        <button className="rounded bg-blue-700 p-2 text-white disabled:opacity-50" disabled={locked || !chosen.length}
          onClick={() => issue(chosen, "create")}>{busy ? "Working…" : "Create selected (" + chosen.length + ")"}</button>
      </div>
      {visible.map(s => <div key={s.roll} className="flex justify-between gap-2 border-b py-2">
        <label><input type="checkbox" checked={chosen.includes(s.roll)}
          disabled={locked || s.linked || (chosen.length >= 10 && !chosen.includes(s.roll))}
          onChange={e => setChosen(e.target.checked ? [...chosen, s.roll] : chosen.filter(r => r !== s.roll))} /> {s.roll} · Class {s.group}</label>
        {s.linked ? <button className="text-blue-700" disabled={locked} onClick={() => issue([s.roll], "reset")}>Linked · Reset password</button> : "Pending"}
      </div>)}
    </section>
  );
}
