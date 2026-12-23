"use client";

import { CircleCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

// Web3Forms public form identifier, visible in the browser.
const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "987ef8f4-e644-4efc-8d8a-c0c3baecf204";
const field = "mt-1 block w-full border bg-white p-3 font-normal";

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sending = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    if (body.has("botcheck")) return;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || (await response.json()).success !== true) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form action="https://api.web3forms.com/submit" method="post" onSubmit={submit}
      onChange={() => !sending && setStatus("idle")}>
      <input type="hidden" name="access_key" value={key} />
      <input type="hidden" name="subject" value="SKIC | New school enquiry" />
      <input type="checkbox" hidden name="botcheck" tabIndex={-1} autoComplete="off" />
      <fieldset disabled={sending} className="grid gap-4 text-sm font-semibold text-slate-800 sm:grid-cols-2">
        <label className="sm:col-span-2">Your name
          <input className={field} name="name" autoComplete="name" required maxLength={90} pattern=".*\S.*" />
        </label>
        <label>Mobile number
          <input className={field} type="tel" name="phone" autoComplete="tel" required
            pattern="(?:[+]91[ ]?)?[0-9]{10}" title="Enter 10 digits, optionally starting with +91" />
        </label>
        <label>Class (optional)
          <input className={field} name="class" placeholder="e.g. Class 6" maxLength={30} />
        </label>
        <label className="sm:col-span-2">Email (optional)
          <input className={field} name="email" type="email" autoComplete="email" maxLength={254} />
        </label>
        <label className="sm:col-span-2">
          Address (optional)
          <input
            className={field}
            name="address"
            placeholder="Village or locality, district"
            maxLength={200}
          />
        </label>
        <label className="sm:col-span-2">Message
          <textarea className={field} rows={4} name="message" required maxLength={1500} />
        </label>
        <p className="sm:col-span-2 font-normal text-slate-600">
          Web3Forms sends your enquiry to the school. Please leave out student IDs and private records.
        </p>
      </fieldset>
      <div role="status" aria-atomic="true">
        {status === "sent" && (
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-900">
            <CircleCheck aria-hidden="true" className="shrink-0" />
            <p>
              <span className="block font-bold">Enquiry submitted successfully!</span>
              Thank you for contacting Shri Krishna Inter College.
            </p>
          </div>
        )}
        {status === "error" && (
          <p className="mt-3 text-sm font-semibold text-red-800">
            Submission could not be confirmed. Please try again or call the school.
          </p>
        )}
      </div>
      {status !== "sent" && (
        <button type="submit" disabled={sending} className="mt-4 w-full py-3 disabled:opacity-60">
          {sending ? "Sending…" : "Submit Enquiry"}
        </button>
      )}
    </form>
  );
}
