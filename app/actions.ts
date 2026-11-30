"use server";

import { headers } from "next/headers";
import { isRateLimited, parseContact, type ContactInput } from "@/lib/contact";

export type ContactState = {
  status: "idle" | "success" | "error";
  error?: "invalid" | "notConfigured" | "rateLimited" | "failed";
  // Echoed back on error because React resets uncontrolled forms after an action.
  values?: ContactInput;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("website")) return { status: "success" };

  const { values, valid } = parseContact(formData);
  if (!valid) return { status: "error", error: "invalid", values };
  const { name, email, message } = values;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return { status: "error", error: "notConfigured", values };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(ip)) return { status: "error", error: "rateLimited", values };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to,
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/\s+/g, " ")}`,
        text: `${message}\n\n— ${name} <${email}>`,
      }),
    });
    return res.ok ? { status: "success" } : { status: "error", error: "failed", values };
  } catch {
    return { status: "error", error: "failed", values };
  }
}
