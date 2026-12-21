"use client";

import { FormEvent, useState } from "react";
import { submitProjectRequest } from "@/services/contact";
import { site } from "@/data/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;

    setSending(true);
    const form = new FormData(event.currentTarget);
    const result = await submitProjectRequest({
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      company: String(form.get("company") || ""),
      service: String(form.get("service") || ""),
      budget: String(form.get("budget") || ""),
      description: String(form.get("description") || ""),
    });
    setSending(false);

    if (result.ok) {
      setSent(true);
      window.location.href = result.mailtoUrl;
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className={sent ? "notice show" : "notice"} role="status">
        Your email application should open with the request addressed to {site.email}.
        Review and send it from your email application.
      </div>
      <div className="form-row">
        <label className="field">
          Full name *
          <input required name="name" autoComplete="name" />
        </label>
        <label className="field">
          Email *
          <input required type="email" name="email" autoComplete="email" />
        </label>
      </div>
      <label className="field">
        Company / organisation
        <input name="company" autoComplete="organization" />
      </label>
      <div className="form-row">
        <label className="field">
          Service needed *
          <select required name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Software engineering</option>
            <option>Website development</option>
            <option>Automation</option>
            <option>Data & analytics</option>
            <option>AI solution</option>
            <option>Digital media</option>
          </select>
        </label>
        <label className="field">
          Budget range
          <select name="budget" defaultValue="">
            <option value="">Select range</option>
            <option>Not sure yet</option>
            <option>Under R25,000</option>
            <option>R25,000 – R75,000</option>
            <option>R75,000+</option>
          </select>
        </label>
      </div>
      <label className="field">
        Project description *
        <textarea required name="description" />
      </label>
      <button className="button lime" type="submit" disabled={sending}>
        {sending ? "Preparing email..." : "Send Project Request"}
      </button>
    </form>
  );
}

