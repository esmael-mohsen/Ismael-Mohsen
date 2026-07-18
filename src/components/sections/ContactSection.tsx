"use client";

import React, { useState } from "react";
import { socials } from "@/data/socials";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { Mail, Check, Copy } from "lucide-react";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the mailto link still works as a fallback.
      window.location.href = `mailto:${socials.email}`;
    }
  };

  const invalid = {
    name: !form.name.trim(),
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email),
    message: !form.message.trim(),
  };
  const hasErrors = invalid.name || invalid.email || invalid.message;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (hasErrors) return;

    // Static site — no backend. Open the visitor's mail client, prefilled.
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;
  };

  const fieldClass = (isInvalid: boolean) =>
    cn(
      "w-full rounded-lg border bg-background/60 px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink-faint focus:outline-none focus-visible:border-brand",
      touched && isInvalid ? "border-destructive/60" : "border-hairline",
    );

  return (
    <SectionContainer id="contact" spacing="loose">
      <SectionHeading
        label="Contact"
        heading="Let's build something"
        subheading="Open to Flutter roles, freelance work, and remote contracts. The form drafts an email — or reach me directly below."
      />

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-2">
        {/* Direct channels */}
        <div className="flex flex-col justify-between gap-8 bg-surface/60 p-8 sm:p-10">
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
              Prefer to reach out directly?
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Email is the fastest way to get a reply. I&apos;m set up to work
              remotely across time zones.
            </p>
          </div>

          <ul className="space-y-3">
            <li>
              <div className="group flex items-center gap-3 rounded-lg border border-hairline bg-background/40 px-4 py-3 transition-colors hover:border-brand/40">
                <Mail className="h-4 w-4 shrink-0 text-brand" />
                <a
                  href={`mailto:${socials.email}`}
                  className="flex-1 truncate text-sm text-ink-muted transition-colors group-hover:text-ink"
                >
                  {socials.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-ink-faint transition-colors hover:text-brand focus-visible:text-brand"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </li>
            <li className="flex gap-3">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg border border-hairline bg-background/40 px-4 py-3 text-center text-sm text-ink-muted transition-colors hover:border-brand/40 hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg border border-hairline bg-background/40 px-4 py-3 text-center text-sm text-ink-muted transition-colors hover:border-brand/40 hover:text-ink"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        {/* Form */}
        <div className="bg-surface/60 p-8 sm:p-10">
          <Reveal width="100%">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={touched && invalid.name}
                    className={fieldClass(invalid.name)}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={touched && invalid.email}
                    className={fieldClass(invalid.email)}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={touched && invalid.message}
                  className={cn(fieldClass(invalid.message), "resize-none")}
                  placeholder="A few lines about what you're working on…"
                />
              </div>

              {touched && hasErrors && (
                <p role="alert" className="text-sm text-destructive">
                  Please fill in your name, a valid email, and a message.
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-brand px-6 py-3 text-sm font-semibold text-[oklch(0.05_0.02_220)] transition-transform hover:-translate-y-0.5"
              >
                Compose email
              </button>
              <p className="text-center text-xs text-ink-faint">
                Opens your email app with the message ready to send.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </SectionContainer>
  );
}
