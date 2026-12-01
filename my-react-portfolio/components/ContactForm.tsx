"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [hasError, setHasError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = form.elements.namedItem("email");
    const message = String(formData.get("message") ?? "").trim();
    const errors: string[] = [];

    if (!name) errors.push("Please enter your name.");
    if (!(email instanceof HTMLInputElement) || !email.validity.valid) {
      errors.push("Please enter a valid email address.");
    }
    if (!message) errors.push("Please add a message.");

    setHasError(errors.length > 0);
    setStatus(
      errors.length
        ? errors.join(" ")
        : `Thanks, ${name}! Your message is ready to send.`, 
    );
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
        <textarea id="message" name="message" required />
      </div>
      <button className="button button-primary" type="submit">
        Send message →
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
