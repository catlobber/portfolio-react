"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const emailInput = form.elements.namedItem("email");
    const subject = String(formData.get("topic") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const errors: string[] = [];

    if (!name) errors.push("Please enter your name.");
    if (!(emailInput instanceof HTMLInputElement) || !emailInput.validity.valid) {
      errors.push("Please enter a valid email address.");
    }
    if (!message) errors.push("Please add a message.");

    if (errors.length) {
      setHasError(true);
      setStatus(errors.join(" "));
      return;
    }

    setHasError(false);
    setStatus("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Your message could not be sent right now. Please try again.";
        setHasError(true);
        setStatus(errorMessage);
        return;
      }

      form.reset();
      setStatus(`Thanks, ${name}! Your message has been sent.`);
    } catch (error) {
      console.error("Failed to send contact form submission.", error);
      setHasError(true);
      setStatus("Your message could not be sent right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" id="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="email">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="topic">What’s this about?</label>
        <select id="topic" name="topic">
          <option>Project idea</option>
          <option>Job opportunity</option>
          <option>Just saying hi</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea id="message" name="message" maxLength={5000} required />
      </div>
      <button className="button button-primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send message →"}
      </button>
      <p
        className={`form-status${hasError ? " form-error" : ""}`}
        id="form-status"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}
