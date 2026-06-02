"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setSent(false);
    // Simulate API
    await new Promise((r) => setTimeout(r, 2000));
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    e.currentTarget.reset();
  }

  return (
    <section className="contact-banner">
      <div className="contact-banner__inner">
        <div className="contact-form-card">
          <header className="contact-banner__header">
            <h2 className="contact-banner__title">Get In Touch</h2>
            <p className="contact-banner__subtitle">We will get back to you shortly.</p>
          </header>

          <form id="contactForm" onSubmit={onSubmit} className="contact-form">
            <div className="contact-form__grid">
              <div className="contact-form__field">
                <label className="contact-form__label contact-form__label--sr" htmlFor="firstName">First Name</label>
                <input id="firstName" name="firstName" autoComplete="given-name" placeholder="First Name" required />
              </div>
              <div className="contact-form__field">
                <label className="contact-form__label contact-form__label--sr" htmlFor="lastName">Last Name</label>
                <input id="lastName" name="lastName" autoComplete="family-name" placeholder="Last Name" required />
              </div>
              <div className="contact-form__field">
                <label className="contact-form__label contact-form__label--sr" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="Email" required />
              </div>
              <div className="contact-form__field">
                <label className="contact-form__label contact-form__label--sr" htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone" />
              </div>
              <div className="contact-form__field contact-form__field--full">
                <label className="contact-form__label contact-form__label--sr" htmlFor="address">Address</label>
                <input id="address" name="address" autoComplete="street-address" placeholder="Address" />
              </div>
              <div className="contact-form__field contact-form__field--full">
                <label className="contact-form__label contact-form__label--sr" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Type your message here"
                  required
                />
              </div>
            </div>

            <div className="contact-form__actions">
              <button type="submit" className={`btn btn--primary ${sending ? "loading" : ""}`} disabled={sending}>
                {sending ? "Submitting..." : "Submit"}
              </button>
            </div>

            <div className="contact-form__status" aria-live="polite">
              {sent && <span>Thanks for submitting!</span>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
