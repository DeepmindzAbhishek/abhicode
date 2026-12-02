import type { ReactNode } from "react";

export function PageIntro({ section, title, description, children }: {
  section: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-intro">
      <div className="container">
        <p className="eyebrow">{section}</p>
        <h1>{title}</h1>
        <p className="intro-copy">{description}</p>
        {children}
      </div>
    </header>
  );
}

export function ContactPrompt({ title = "Have a project in mind?", projectId }: { title?: string; projectId?: string }) {
  return (
    <aside className="container contact-prompt" aria-label="Project enquiries">
      <div><h2>{title}</h2><p>Tell us what you need and where you’d like to start.</p></div>
      <a className="button" href={projectId ? `/contact/?project=${encodeURIComponent(projectId)}` : "/contact/"}>Request an intro call</a>
    </aside>
  );
}
