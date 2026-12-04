"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { ProjLink } from "../../../components/ProjLink";
import { EmailDisplay, MobileDisplay } from "../../../components/ContactInfo";

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrorCode = "required" | "tooLong" | "invalidEmail";
type SubmissionStatus = "idle" | "submitting" | "success" | "error";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  hp_field: string; // honeypot field; must stay empty for real visitors
}

const INITIAL_FORM_STATE: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  hp_field: ""
};

const MAX_LENGTHS: Record<FieldName, number> = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000
};

export default function ContactPage() {
  const t = useTranslations();
  const locale = useLocale();

  const [formState, setFormState] = useState<FormState>(INITIAL_FORM_STATE);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, FieldErrorCode>>>({});
  const [statusMessage, setStatusMessage] = useState("");

  const errorMessageFor = (code: FieldErrorCode) => t(`contactForm.errors.${code}`);

  const handleChange =
    (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((previous) => ({ ...previous, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Guard against accidental duplicate submissions (e.g. a double click
    // or double Enter press) while a request is already in flight.
    if (status === "submitting") return;

    setStatus("submitting");
    setFieldErrors({});
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState)
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.ok) {
        setStatus("success");
        setStatusMessage(t("contactForm.successMessage"));
        setFormState(INITIAL_FORM_STATE);
        return;
      }

      if (data?.error === "validation" && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        setStatus("error");
        setStatusMessage(t("contactForm.validationErrorMessage"));
        return;
      }

      if (response.status === 429) {
        setStatus("error");
        setStatusMessage(t("contactForm.rateLimitedMessage"));
        return;
      }

      setStatus("error");
      setStatusMessage(t("contactForm.deliveryErrorMessage"));
    } catch {
      setStatus("error");
      setStatusMessage(t("contactForm.networkErrorMessage"));
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{t("contactForm.heading")}</h1>
      <p className="mb-6">{t("contactForm.intro")}</p>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-md border border-green-200 bg-green-50 p-4 text-green-800 text-center"
        >
          <p className="font-semibold">{t("contactForm.successMessage")}</p>
          <p className="mt-2 text-sm">{t("contactForm.sendAnotherMessageHint")}</p>
        </div>
      ) : (
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot field: hidden from sighted users, assistive tech (via
            aria-hidden), and autofill/password managers (via display:none -
            many autofill engines only respect that over off-screen
            positioning). Left for bots that blindly fill every input. */}
        <div
          aria-hidden="true"
          style={{ display: "none" }}
        >
          <label htmlFor="contact-hp-field">{t("contactForm.honeypotLabel")}</label>
          <input
            id="contact-hp-field"
            name="hp_field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formState.hp_field}
            onChange={handleChange("hp_field")}
          />
        </div>

        <div>
          <label htmlFor="contact-name" className="block font-semibold mb-1">
            {t("contactForm.nameLabel")}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={MAX_LENGTHS.name}
            autoComplete="name"
            value={formState.name}
            onChange={handleChange("name")}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#1F3266]"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1 text-sm text-red-600">
              {errorMessageFor(fieldErrors.name)}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-semibold mb-1">
            {t("contactForm.emailLabel")}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={MAX_LENGTHS.email}
            autoComplete="email"
            value={formState.email}
            onChange={handleChange("email")}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#1F3266]"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1 text-sm text-red-600">
              {errorMessageFor(fieldErrors.email)}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-subject" className="block font-semibold mb-1">
            {t("contactForm.subjectLabel")}
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={MAX_LENGTHS.subject}
            value={formState.subject}
            onChange={handleChange("subject")}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#1F3266]"
          />
          {fieldErrors.subject && (
            <p id="contact-subject-error" className="mt-1 text-sm text-red-600">
              {errorMessageFor(fieldErrors.subject)}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="block font-semibold mb-1">
            {t("contactForm.messageLabel")}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            maxLength={MAX_LENGTHS.message}
            value={formState.message}
            onChange={handleChange("message")}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#1F3266]"
          />
          {fieldErrors.message && (
            <p id="contact-message-error" className="mt-1 text-sm text-red-600">
              {errorMessageFor(fieldErrors.message)}
            </p>
          )}
        </div>

        <p className="text-sm text-gray-600">
          {t.rich("contactForm.privacyNotice", {
            link: (chunks) => (
              <ProjLink href={`/${locale}/impressum`} newTab={false}>
                {chunks}
              </ProjLink>
            )
          })}
        </p>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-block px-6 py-2 bg-slate-600 text-white rounded-xl shadow hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-slate-600"
          >
            {isSubmitting ? t("contactForm.submitting") : t("contactForm.submit")}
          </button>
        </div>

        <div
          role="status"
          aria-live="polite"
          className={statusMessage ? "text-sm text-red-700" : "sr-only"}
        >
          {statusMessage}
        </div>
      </form>
      )}

      <div className="mt-10 pt-6 border-t border-gray-200 text-sm text-gray-600">
        <p className="mb-2">{t("contactForm.alternativeIntro")}</p>
        <ul className="space-y-1">
          <li>
            <strong>{t("emailLabel")}:</strong> <EmailDisplay />
          </li>
          <li>
            <strong>{t("mobileLabel")}:</strong> <MobileDisplay />
          </li>
          <li>
            <strong>{t("addressLabel")}:</strong>
            <br />
            {t("addressLine1")}
            <br />
            {t("addressLine2")}
          </li>
          <li>
            <strong>{t("websiteLabel")}:</strong>{" "}
            <ProjLink href={t("websiteURL")}>{t("websiteText")}</ProjLink>
          </li>
          <li>
            <strong>{t("linkedinLabel")}:</strong>{" "}
            <ProjLink href={t("linkedinURL")}>{t("linkedinName")}</ProjLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
