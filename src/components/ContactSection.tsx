import { useRef, useState, type FormEvent } from "react";
import { projects, studio } from "../content/studio";

type Submission = { status: "idle" | "sending" | "sent" } | { status: "error"; message: string };

export function ContactSection() {
  const projectId = new URLSearchParams(window.location.search).get("project");
  const reference = projects.find(({ id }) => id === projectId);
  const [submission, setSubmission] = useState<Submission>({ status: "idle" });
  const sending = useRef(false);

  async function submitCallRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    sending.current = true;
    setSubmission({ status: "sending" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fields), projectId: reference?.id }),
      });
      if (response.status === 201) {
        form.reset();
        setSubmission({ status: "sent" });
        return;
      }
      const message = response.status === 400
        ? "Enter your name, a valid email address, and project details."
        : "We couldn’t save your request. Please try again or email us directly.";
      setSubmission({ status: "error", message });
    } catch {
      setSubmission({ status: "error", message: "We couldn’t connect. Please try again or email us directly." });
    } finally {
      sending.current = false;
    }
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h1 id="contact-title">Tell us what you’re <em>building.</em></h1>
          <p>Tell us what you want to improve, what systems are involved, and when you’d like to get started.</p>
          <a className="contact-email" href={`mailto:${studio.email}`}>{studio.email}</a>
        </div>
        <div>
          <p role="status">
            {submission.status === "sent" && "Thanks, we received your request. We’ll reach out by email to discuss a call."}
          </p>
          {submission.status !== "sent" && (
            <form onSubmit={submitCallRequest} className="contact-form">
              <div className="form-row">
                <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              </div>
              {reference && <p className="form-note">Related project: {reference.title}</p>}
              <label>Project details<textarea name="project" rows={4} required maxLength={1500} /></label>
              <div hidden><label>Company website<input name="companyWebsite" autoComplete="off" tabIndex={-1} /></label></div>
              <button className="button" type="submit" disabled={submission.status === "sending"}>
                {submission.status === "sending" ? "Sending…" : "Request a call"}
              </button>
              {submission.status === "error" && <p role="alert">{submission.message}</p>}
              <p className="form-note">We’ll use your email to follow up about this enquiry.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
