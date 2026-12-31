"use client";

import { useId, useState, type FormEvent } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "mt-2 block w-full rounded-md border border-rc-line bg-rc-bg px-4 text-rc-ink placeholder:text-rc-muted focus-visible:border-rc-accent aria-[invalid=true]:border-rc-accent";

export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const fullName = String(data.fullName ?? "").replace(/\s+/g, " ").trim();
    const email = String(data.email ?? "").trim().toLowerCase();
    const message = String(data.message ?? "").trim();
    const website = String(data.website ?? "");

    const nextErrors: Record<string, string> = {};
    if (!fullName) nextErrors.fullName = "Please enter your name.";
    else if (fullName.length > 80) nextErrors.fullName = "Name must be 80 characters or fewer.";

    if (!email) nextErrors.email = "Please enter your email address.";
    else if (email.length > 254 || !EMAIL_RE.test(email))
      nextErrors.email = "Please enter a valid email address.";

    if (!message) nextErrors.message = "Please enter a message.";
    else if (message.length > 1000) nextErrors.message = "Message must be 1000 characters or fewer.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, message, website }),
      });

      const payload = await res.json();

      if (!res.ok) {
        setErrors(payload.errors ?? {});
        setStatus("error");
        setFeedback(payload.error ?? "Something went wrong. Please email contact@rcvitc.in.");
        return;
      }

      form.reset();
      setStatus("sent");
      setFeedback(
        payload.message ??
          "Thanks for reaching out. We will write back soon."
      );
    } catch {
      setStatus("error");
      setFeedback("Could not send right now. Please email contact@rcvitc.in directly.");
    }
  }

  return (
    <form
      noValidate
      aria-label="Send us a message"
      onSubmit={handleSubmit}
      className="grid gap-5 sm:grid-cols-2"
    >
      <div>
        <label htmlFor={`${id}-fullName`} className="type-ui block text-rc-ink">
          Your name
        </label>
        <input
          id={`${id}-fullName`}
          name="fullName"
          type="text"
          autoComplete="name"
          maxLength={80}
          aria-invalid={Boolean(errors.fullName)}
          className={`${inputClass} min-h-12`}
        />
        {errors.fullName && (
          <p className="mt-1.5 text-sm text-rc-accent">{errors.fullName}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="type-ui block text-rc-ink">
          Your email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          aria-invalid={Boolean(errors.email)}
          className={`${inputClass} min-h-12`}
        />
        {errors.email && (
          <p className="mt-1.5 text-sm text-rc-accent">{errors.email}</p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="type-ui block text-rc-ink">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          maxLength={1000}
          aria-invalid={Boolean(errors.message)}
          className={`${inputClass} resize-y py-3`}
        />
        {errors.message && (
          <p className="mt-1.5 text-sm text-rc-accent">{errors.message}</p>
        )}
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="type-ui inline-flex min-h-12 w-full items-center justify-center rounded-md bg-rc-accent px-7 text-rc-bg transition-colors hover:bg-rc-accent-deep disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>

        <p
          aria-live="polite"
          className={
            feedback
              ? `text-sm ${status === "sent" ? "text-rc-ink" : "text-rc-accent"}`
              : "sr-only"
          }
        >
          {feedback}
        </p>
      </div>
    </form>
  );
}
