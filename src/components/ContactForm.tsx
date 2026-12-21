"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Mail } from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [checkedValid, setCheckedValid] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = "Please enter your name.";
    }
    if (!email.trim()) {
      next.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address format.";
    }
    if (!organisation.trim()) {
      next.organisation = "Please enter your organisation name.";
    }
    if (!message.trim() || message.trim().length < 15) {
      next.message =
        "Please describe which systems you want reviewed and which decision the review should support (at least 15 characters).";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setCheckedValid(true);
    } else {
      setCheckedValid(false);
    }
  }

  const mailtoSubject = encodeURIComponent(
    `Ashlar security review inquiry — ${organisation.trim() || "Organisation"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name.trim()}\nWork email: ${email.trim()}\nOrganisation: ${organisation.trim()}\n\nWhat do you need:\n${message.trim()}`
  );
  const mailtoHref = `mailto:?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-6 sm:p-8">
      {/* Prominent non-sensitive data warning */}
      <div
        role="note"
        className="mb-6 flex items-start gap-3 rounded-2xl border border-[#E6C5B0] bg-[#FAF0E8] p-4 text-sm text-[#6E2F0C]"
      >
        <AlertTriangle
          className="mt-0.5 h-5 w-5 shrink-0 text-[#A64B17]"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-[#17120E]">
            Do not send passwords, secrets, or customer data through this form.
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#5E4A3D]">
            Do not include credentials, API keys, private customer records, or
            sensitive production data.
          </p>
        </div>
      </div>

      {/* Exact non-delivery notice */}
      <div
        role="status"
        className="mb-6 rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE] p-4 text-xs leading-relaxed text-[#4A423A]"
      >
        <span className="font-semibold text-[#17120E]">Form notice: </span>
        This form does not send email. Submitting it only checks that the
        fields are filled in. Nothing is delivered to an inbox.
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#17120E]"
          >
            Name <span className="text-[#A64B17]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setCheckedValid(false);
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#D8CEBE] bg-white px-4 py-2.5 text-sm text-[#17120E] placeholder:text-[#8C8175] focus:border-[#A64B17] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#9B2C1B]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#17120E]"
          >
            Work email <span className="text-[#A64B17]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setCheckedValid(false);
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[#D8CEBE] bg-white px-4 py-2.5 text-sm text-[#17120E] placeholder:text-[#8C8175] focus:border-[#A64B17] focus:outline-none"
            placeholder="name@company.example"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#9B2C1B]"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-organisation"
            className="block text-sm font-medium text-[#17120E]"
          >
            Organisation <span className="text-[#A64B17]">*</span>
          </label>
          <input
            id="contact-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            value={organisation}
            onChange={(e) => {
              setOrganisation(e.target.value);
              setCheckedValid(false);
            }}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={
              errors.organisation ? "contact-organisation-error" : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-[#D8CEBE] bg-white px-4 py-2.5 text-sm text-[#17120E] placeholder:text-[#8C8175] focus:border-[#A64B17] focus:outline-none"
            placeholder="Company or team name"
          />
          {errors.organisation && (
            <p
              id="contact-organisation-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#9B2C1B]"
            >
              {errors.organisation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[#17120E]"
          >
            What do you need? <span className="text-[#A64B17]">*</span>
          </label>
          <p id="contact-message-help" className="mt-1 text-xs text-[#5E564D]">
            Explain which systems you want reviewed, which decision the review
            should support, whether the main concern involves access, cloud
            settings, privacy, backups, or general posture, what documents or
            exports are available, and any scope you have in mind.
          </p>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setCheckedValid(false);
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? "contact-message-help contact-message-error"
                : "contact-message-help"
            }
            className="mt-2 w-full rounded-xl border border-[#D8CEBE] bg-white px-4 py-2.5 text-sm text-[#17120E] placeholder:text-[#8C8175] focus:border-[#A64B17] focus:outline-none"
            placeholder="Systems in scope, decision to support, and documents/exports available..."
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#9B2C1B]"
            >
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
          >
            Check message
          </button>

          {checkedValid && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#DDD4C5] bg-white px-5 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open draft in email client (mailto:)</span>
            </a>
          )}
        </div>
      </form>

      {checkedValid && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-[#C9D8C5] bg-[#F1F6EF] p-4 text-sm text-[#1F3A1A]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#2E5E26]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                All required fields are filled in.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#2F4D29]">
                This form does not send email. Submitting it only checks that
                the fields are filled in. Nothing was delivered to an inbox. If
                you would like to keep a local draft, you can use the{" "}
                <span className="font-medium">
                  Open draft in email client (mailto:)
                </span>{" "}
                button above to pre-fill your email app.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
