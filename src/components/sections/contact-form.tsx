"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { contact } from "@/data";
import { MotionButton } from "@/components/ui/motion-button";

type ContactField = "name" | "email" | "subject" | "message";

const fieldIds: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  subject: "contact-subject",
  message: "contact-message",
};

const initialFeedback = `Your email app will open a draft to ${contact.email}.`;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [feedback, setFeedback] = useState(initialFeedback);
  const [invalidField, setInvalidField] = useState<ContactField | null>(null);
  const reduceMotion = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    const missingField = (Object.keys(values) as ContactField[]).find((field) => !values[field]);
    const invalidEmail = !missingField && !emailPattern.test(values.email);
    const fieldWithError = missingField ?? (invalidEmail ? "email" : null);

    if (fieldWithError) {
      setInvalidField(fieldWithError);
      setFeedback(
        invalidEmail
          ? "Please enter a valid email address."
          : "Please complete each field before continuing.",
      );
      document.getElementById(fieldIds[fieldWithError])?.focus();
      return;
    }

    const body = `From: ${values.name} (${values.email})\n\n${values.message}`;
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;

    setInvalidField(null);
    setFeedback("Your email app should open with the message ready to send.");
    window.location.href = mailto;
  }

  function clearError(event: ChangeEvent<HTMLFormElement>) {
    if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) return;

    const editedField = event.target.name as ContactField;
    if (!fieldIds[editedField] || editedField !== invalidField) return;
    const value = event.target.value.trim();
    const isValid = editedField === "email" ? emailPattern.test(value) : value.length > 0;
    if (!isValid) return;

    setInvalidField(null);
    setFeedback(initialFeedback);
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      onSubmit={handleSubmit}
      onChange={clearError}
      noValidate
    >
      <label htmlFor={fieldIds.name}>Your name</label>
      <input
        id={fieldIds.name}
        name="name"
        type="text"
        autoComplete="name"
        maxLength={120}
        required
        aria-invalid={invalidField === "name"}
        aria-describedby="contact-feedback"
        placeholder="Your name"
      />

      <label htmlFor={fieldIds.email}>Email address</label>
      <input
        id={fieldIds.email}
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
        aria-invalid={invalidField === "email"}
        aria-describedby="contact-feedback"
        placeholder="you@example.com"
      />

      <label htmlFor={fieldIds.subject}>Subject</label>
      <input
        id={fieldIds.subject}
        name="subject"
        type="text"
        maxLength={120}
        required
        aria-invalid={invalidField === "subject"}
        aria-describedby="contact-feedback"
        placeholder="A good idea starts here"
      />

      <label htmlFor={fieldIds.message}>Your message</label>
      <textarea
        id={fieldIds.message}
        name="message"
        rows={3}
        maxLength={1500}
        required
        aria-invalid={invalidField === "message"}
        aria-describedby="contact-feedback"
        placeholder="Tell me a little about it..."
      />

      <MotionButton className="button button-primary form-submit" type="submit">
        Prepare email <span className="button-arrow" aria-hidden="true">↗</span>
      </MotionButton>
      <div id="contact-feedback" aria-live={invalidField ? "assertive" : "polite"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={feedback}
            className={`form-feedback${invalidField ? " is-error" : ""}`}
            role={invalidField ? "alert" : "status"}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            {feedback}
          </motion.p>
        </AnimatePresence>
      </div>
    </form>
  );
}
