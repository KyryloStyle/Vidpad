"use client";

import { useState, type FormEvent } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-7 sm:p-8">
      <p className="mb-1 font-display text-xl font-bold text-gray-900">
        Get the GDPR data-mapping checklist
      </p>
      <p className="mb-5 text-base leading-relaxed text-gray-500">
        A step-by-step worksheet for finding every place your business sends personal data.
        Currently being finalised — leave your email and it lands in your inbox the day it ships.
      </p>

      {status === "success" ? (
        <p className="text-base font-medium text-gray-900">
          You&apos;re on the list ✓ — the checklist is coming soon, and you&apos;ll be the first to
          get it. No newsletter, no spam.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="you@yourbusiness.com"
            aria-label="Email address"
            className="w-full flex-1 rounded-full border border-gray-200 bg-white px-5 py-3 text-base text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full bg-blue-600 px-7 py-3 text-base font-semibold text-white transition-all hover:bg-blue-700 disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Send it to me"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600">
          That didn&apos;t work — check the email address and try again.
        </p>
      )}
    </div>
  );
}
