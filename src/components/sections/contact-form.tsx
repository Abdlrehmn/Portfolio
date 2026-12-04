"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/data";

export function ContactForm() {
  const [feedback, setFeedback] = useState(`Your email app will open a draft to ${contact.email}.`);
  const [hasError, setHasError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const subject = String(values.get("subject") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !subject || !message || !validEmail) {
      setFeedback(!name || !subject || !message ? "Please complete each field before continuing." : "Please enter a valid email address.");
      setHasError(true);
      return;
    }
    const body = `From: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFeedback("Your email app should open with the message ready to send.");
    setHasError(false);
  }

  function clearError() {
    if (!hasError) return;
    setHasError(false);
    setFeedback(`Your email app will open a draft to ${contact.email}.`);
  }

  return <form id="contact-form" className="contact-form" onSubmit={handleSubmit} noValidate onChange={clearError}>
    <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Your name" />
    <label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
    <label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" type="text" required placeholder="A good idea starts here" />
    <label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" rows={3} required placeholder="Tell me a little about it…" />
    <button className="button button-primary form-submit" type="submit">Prepare email <span aria-hidden="true">↗</span></button>
    <p className={`form-feedback${hasError ? " is-error" : ""}`} aria-live="polite">{feedback}</p>
  </form>;
}
