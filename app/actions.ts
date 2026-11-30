"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  error?: "invalid" | "notConfigured" | "failed";
  // Echoed back on error because React resets uncontrolled forms after an action.
  values?: { name: string; email: string; message: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("website")) return { status: "success" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const values = { name, email, message };
  if (
    !name || name.length > 100 ||
    !EMAIL_RE.test(email) || email.length > 200 ||
    !message || message.length > 5000
  ) {
    return { status: "error", error: "invalid", values };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return { status: "error", error: "notConfigured", values };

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
