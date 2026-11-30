"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";
import type { Dictionary } from "@/lib/dictionaries";

const initial: ContactState = { status: "idle" };
const field =
  "mt-1 w-full rounded border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent";

export function ContactForm({ dict }: { dict: Dictionary["contact"] }) {
  const [state, action, pending] = useActionState(sendContact, initial);

  return (
    <form action={action} className="grid max-w-xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          {dict.name}
          <input name="name" required maxLength={100} autoComplete="name" defaultValue={state.values?.name} className={field} />
        </label>
        <label className="text-sm">
          {dict.email}
          <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={state.values?.email} className={field} />
        </label>
      </div>
      <label className="text-sm">
        {dict.message}
        <textarea name="message" required rows={5} maxLength={5000} defaultValue={state.values?.message} className={field} />
      </label>
      <div className="hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90 disabled:opacity-60"
        >
          {pending ? dict.sending : dict.send}
        </button>
        <p role="status" className={`text-sm ${state.status === "error" ? "text-red-500" : "text-accent"}`}>
          {state.status === "success" && dict.success}
          {state.status === "error" && dict.errors[state.error ?? "failed"]}
        </p>
      </div>
    </form>
  );
}
