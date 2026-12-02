import type { FormEvent } from "react";
import { projects, studio } from "../content/studio";

export function ContactSection() {
  const projectId = new URLSearchParams(window.location.search).get("project");
  const reference = projects.find(({ id }) => id === projectId)?.title;

  function openCallRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const project = String(fields.get("project") ?? "").trim();
    const subject = encodeURIComponent(reference ? `Project call request · ${reference}` : "Project call request");
    const body = encodeURIComponent(
      `Hi ${studio.name},\n\nI’d like to discuss a project on a call.\n\n${project}\n\nName: ${name}\nEmail: ${email}`,
    );
    window.location.href = `mailto:${studio.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h1 id="contact-title">Tell us what you’re <em>building.</em></h1>
          <p>Tell us what you want to improve, what systems are involved, and when you’d like to get started. On the call, we can discuss scope and next steps.</p>
          <a className="contact-email" href={`mailto:${studio.email}`}>{studio.email}</a>
        </div>
        <form onSubmit={openCallRequest} className="contact-form">
          <div className="form-row">
            <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          </div>
          {reference && <p className="form-note">Related project: {reference}</p>}
          <label>Project details<textarea name="project" rows={4} required maxLength={1500} /></label>
          <button className="button button-light" type="submit">Open email draft</button>
          <p className="form-note">Opens a draft in your email app for you to send.</p>
        </form>
      </div>
    </section>
  );
}
