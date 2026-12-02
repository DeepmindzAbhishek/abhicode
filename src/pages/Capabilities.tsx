import { AudioLines, Blocks, Building2, CircuitBoard, Cloud, Code2 } from "lucide-react";
import { ContactPrompt, PageIntro } from "../components/PageIntro";
import { aiCapabilities, aiDelivery, projectPath } from "../content/site";
import { industries, process, projects, services } from "../content/studio";

function Catalog({ entries }: { entries: readonly { title: string; description: string; examples?: string }[] }) {
  return (
    <div className="tile-grid">
      {entries.map(({ title, description, examples }) => (
        <article className="tile" id={title === "Business Process Automation" ? "automation" : undefined} key={title}>
          <h3>{title}</h3><p>{description}</p>
          {examples && <p className="examples">{examples}</p>}
        </article>
      ))}
    </div>
  );
}

export function ExpertisePage() {
  return (
    <>
      <PageIntro section="Expertise" title="Software engineering for business operations."
        description="From product architecture and web applications to cloud deployment, integrations, and modernization." />
      <section className="container section" aria-label="Engineering services"><Catalog entries={services} /></section>
      <ContactPrompt />
    </>
  );
}

const aiIcons = {
  "Conversation intelligence": AudioLines,
  "Conversational voice AI": AudioLines,
  "AI for meetings": AudioLines,
  "Document and knowledge assistants": Blocks,
  "AI workflow automation": CircuitBoard,
  "AI service monitoring": Cloud,
};

export function AIPage() {
  return (
    <>
      <PageIntro section="AI Solutions" title="Use AI where it helps your team."
        description="We build AI into everyday workflows, from analyzing customer conversations to finding answers in internal documents and handling routine requests." />
      <section className="container section" aria-labelledby="ai-use-cases">
        <div className="section-heading"><h2 id="ai-use-cases">What we can build</h2></div>
        <div className="tile-grid">
          {aiCapabilities.map((capability) => {
            const Icon = aiIcons[capability.title as keyof typeof aiIcons] ?? Code2;
            return (
              <article className="tile" key={capability.title}>
                <span className="tile-icon"><Icon size={23} aria-hidden="true" /></span>
                <h3>{capability.title}</h3><p>{capability.description}</p>
                <p className="examples">{capability.detail}</p>
                {capability.projectId && projects.some(({ id }) => id === capability.projectId) && (
                  <a className="project-link" href={projectPath(capability.projectId)} aria-label={`Related work for ${capability.title}`}>Related work</a>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <section className="featured-section" aria-labelledby="ai-delivery">
        <div className="container section">
          <div className="section-heading"><h2 id="ai-delivery">How we take AI into production</h2></div>
          <Catalog entries={aiDelivery} />
        </div>
      </section>
      <ContactPrompt title="Which workflow would you like to improve?" />
    </>
  );
}

export function IndustriesPage() {
  return (
    <>
      <PageIntro section="Industries" title="Software for the way your industry works."
        description="Explore where we apply automation, integration, and product engineering across different operating environments." />
      <section className="container section" aria-label="Industries served">
        <div className="tile-grid">
          {industries.map(({ title, description }) => (
            <article key={title} className="tile">
              <span className="tile-icon"><Building2 size={22} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactPrompt />
    </>
  );
}

export function ProcessPage() {
  return (
    <>
      <PageIntro section="Our process" title="From first call to production."
        description="Work directly with the people designing and building your software. Review decisions and try the product as it takes shape." />
      <section className="container section" aria-label="Project milestones">
        <ol className="process-list">
          {process.map(({ title, description }) => <li key={title}><h2>{title}</h2><p>{description}</p></li>)}
        </ol>
      </section>
      <ContactPrompt />
    </>
  );
}
