"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { temporaryPassword, validDrafts } from "@/lib/loginDraft";
import { issueLogins } from "./actions";

type Row = { roll: string; username: string; group: string; linked: boolean };

export default function Accounts({ rows, enabled }: { rows: Row[]; enabled: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [slips, setSlips] = useState<Awaited<ReturnType<typeof issueLogins>>>([]);
  const [error, setError] = useState(false);
  const visible = rows.filter(r => r.username.includes(query.trim().toLowerCase()) || r.roll.includes(query.trim()));
  const pending = visible.filter(r => !r.linked);
  const [draft, setDraft] = useState<{
    usernames: string[]; mode: "reset" | "create"; passwords: string[];
  } | null>(null);
  const [show, setShow] = useState(false);
  const locked = busy || !!slips.length || !enabled || !!draft;

  function review(usernames: string[], mode: "create" | "reset") {
    if (locked) return;
    setShow(false);
    setError(false);
    setDraft({ usernames, mode, passwords: usernames.map(() => temporaryPassword()) });
    requestAnimationFrame(() => document.getElementById("draft-0")?.focus());
  }

  function edit(index: number, value: string) {
    setDraft(d => d && ({ ...d, passwords: d.passwords.map((v,i) => i === index ? value : v) }));
  }

  async function issue() {
    if (!draft || busy || !enabled || !validDrafts(draft.passwords, draft.usernames.length)) return;
    const { usernames, mode, passwords } = draft;
    setBusy(true);
    setError(false);
    try {
      setSlips(await issueLogins(usernames, mode, passwords));
      setChosen([]);
    } catch { setError(true); }
    finally { setDraft(null); setBusy(false); router.refresh(); }
  }

  return (
    <section className="space-y-4 text-sm">
      <p>Usernames stay the same after promotion. Choose two students for the first sign-in check. Issue up to ten at a time after testing. Give each password privately to the correct student.</p>
      {draft && <fieldset disabled={busy} className="space-y-3 rounded-xl border bg-white p-4">
        <h2 className="font-semibold">Review temporary passwords</h2>
        <p>Students must change these at first sign-in. Use a different password for each student.
          Use 12–64 characters with uppercase, lowercase and numbers. Avoid spaces, SKIC, password and long digit sequences.</p>
        {draft.mode === "reset" && <p role="alert">Resetting signs this student out on all devices.</p>}
        {draft.usernames.map((username, i) => <div key={username} className="flex flex-wrap items-center gap-2">
          <label htmlFor={"draft-" + i} className="font-medium">{username}</label>
          <input id={"draft-" + i} type={show ? "text" : "password"} autoComplete="new-password"
            autoCapitalize="none" spellCheck={false} maxLength={64}
            className="min-w-0 rounded border p-2 font-mono" value={draft.passwords[i]}
            onChange={e => edit(i, e.target.value)} />
          <button type="button" className="text-blue-700" onClick={() => edit(i, temporaryPassword())}>Regenerate</button>
        </div>)}
        <label className="block"><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /> Show passwords</label>
        {!validDrafts(draft.passwords, draft.usernames.length) &&
          <p role="alert" className="text-red-700">Check the rules above and remove duplicate passwords.</p>}
        <button className="rounded bg-blue-700 p-2 text-white disabled:opacity-50"
          disabled={!validDrafts(draft.passwords, draft.usernames.length)} onClick={issue}>
          {busy ? "Saving…" : draft.mode === "reset" ? "Confirm reset" : "Create accounts"}
        </button>
        <button className="ml-4" onClick={() => setDraft(null)}>Cancel</button>
      </fieldset>}
      {error && <p role="alert">Check account status before retrying. Reset any linked account whose password was lost.</p>}
      {!!slips.length && <div className="space-y-3 rounded border bg-white p-4">
        <strong>Temporary passwords · shown once</strong>
        {slips.map(s => <p key={s.username}>{s.username} · <code>{s.password ?? s.error}</code></p>)}
        <button className="rounded bg-slate-800 p-2 text-white" onClick={() => setSlips([])}>Clear passwords</button>
      </div>}
      <div className="flex flex-wrap items-center gap-3">
        <input className="rounded border bg-white p-2" aria-label="Username or roll number" placeholder="Username or roll number" value={query}
          disabled={!!draft} onChange={e => { setQuery(e.target.value); setChosen([]); }} />
        <span>{pending.length} pending of {visible.length}</span>
        <button disabled={locked} onClick={() => setChosen(pending.slice(0, 10).map(s => s.username))}>Select next 10</button>
        <button className="rounded bg-blue-700 p-2 text-white disabled:opacity-50" disabled={locked || !chosen.length}
          onClick={() => review(chosen, "create")}>{busy ? "Working…" : "Create selected (" + chosen.length + ")"}</button>
      </div>
      {visible.map(s => <div key={s.username} className="flex justify-between gap-2 border-b py-2">
        <label><input type="checkbox" checked={chosen.includes(s.username)}
          disabled={locked || s.linked || (chosen.length >= 10 && !chosen.includes(s.username))}
          onChange={e => setChosen(e.target.checked ? [...chosen, s.username] : chosen.filter(r => r !== s.username))} /> Username <strong>{s.username}</strong> · Roll {s.roll} · Class {s.group}</label>
        {s.linked ? <button className="text-blue-700" disabled={locked} onClick={() => review([s.username], "reset")}>Linked · Reset password</button> : "Pending"}
      </div>)}
    </section>
  );
}
