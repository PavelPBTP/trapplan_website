"use client";

import { useState, type FormEvent } from "react";
import type { PartnerCopy } from "@/lib/copy/partner";

type Status = "idle" | "sending" | "success" | "error";

const labelClass = "mb-2 block text-[15px] font-medium text-bone";
const inputClass =
  "h-[50px] w-full rounded-[6px] border border-[rgba(244,241,234,0.22)] bg-void px-4 text-[16px] text-bone outline-none transition-colors focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]";

export default function SubmitGameForm({ copy }: { copy: PartnerCopy["form"] }) {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    setStatus("sending");

    // The lead endpoint takes one free-text message, so game details travel there.
    const message = [
      `Steam: ${field("steam")}`,
      `Release: ${field("release") || "-"}`,
      `Wishlists: ${field("wishlists") || "-"}`,
      field("notes") ? `Notes: ${field("notes")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/send-to-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: field("name"),
          company: field("studio"),
          email: field("email"),
          message,
          source: "Game submission (revenue share)",
        }),
      });
      if (!response.ok) throw new Error(`Submission failed: ${response.status}`);
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="g-steam" className={labelClass}>{copy.steam}</label>
        <input
          id="g-steam"
          name="steam"
          type="url"
          required
          maxLength={300}
          pattern="https://store\.steampowered\.com/app/.+"
          title={copy.steamHint}
          placeholder="https://store.steampowered.com/app/…"
          className={`${inputClass} placeholder:text-secondary`}
        />
      </div>
      <div>
        <label htmlFor="g-release" className={labelClass}>{copy.release}</label>
        <input id="g-release" name="release" maxLength={80} className={inputClass} />
      </div>
      <div>
        <label htmlFor="g-wishlists" className={labelClass}>{copy.wishlists}</label>
        <input id="g-wishlists" name="wishlists" inputMode="numeric" maxLength={40} className={inputClass} />
      </div>
      <div>
        <label htmlFor="g-name" className={labelClass}>{copy.name}</label>
        <input id="g-name" name="name" required maxLength={120} autoComplete="name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="g-studio" className={labelClass}>{copy.studio}</label>
        <input id="g-studio" name="studio" maxLength={200} autoComplete="organization" className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="g-email" className={labelClass}>{copy.email}</label>
        <input id="g-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="g-notes" className={labelClass}>{copy.notes}</label>
        <textarea id="g-notes" name="notes" rows={4} maxLength={3000} className={`${inputClass} h-auto py-3`} />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="h-[56px] w-full cursor-pointer rounded-[6px] bg-brand px-8 font-display text-[17px] font-bold text-void transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? copy.sending : copy.send}
        </button>
        <p role="status" className="mt-4 text-[15px] text-bone">
          {status === "success" ? copy.success : status === "error" ? copy.error : ""}
        </p>
      </div>
    </form>
  );
}
