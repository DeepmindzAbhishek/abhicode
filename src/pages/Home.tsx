import { AudioLines, Code2, Workflow } from "lucide-react";
import { ContactPrompt } from "../components/PageIntro";
import { featuredProjectIds } from "../content/site";
import { projects } from "../content/studio";
import { teamHeadcount } from "../content/team";
import { ProjectCard } from "./Work";

const capabilities = [
  { icon: Code2, title: "Custom software", copy: "Build SaaS products, internal platforms, and web applications around the way your business works.", href: "/expertise/", label: "Explore engineering" },
  { icon: AudioLines, title: "Applied AI", copy: "Turn conversations and documents into useful information, and build voice assistants for routine customer interactions.", href: "/ai/", label: "Explore AI solutions" },
  { icon: Workflow, title: "Automation & integration", copy: "Connect applications, data, and operational infrastructure so information moves reliably between them.", href: "/expertise/#automation", label: "Explore automation" },
];

export function HomePage() {
  const featured = featuredProjectIds.flatMap((id) => projects.filter((project) => project.id === id));

  return (
    <>
      <section className="home-hero">
        <div className="container hero-layout">
          <div>
            <p className="eyebrow">Independent software & AI studio</p>
            <h1>Custom software for <span>complex operations.</span></h1>
            <p className="hero-copy">We build systems that connect your tools, automate manual work, and turn customer conversations into insights your team can use.</p>
            <div className="intro-actions">
              <a className="button" href="/contact/">Request an intro call</a>
              <a className="button button-outline" href="/work/">Explore our work</a>
            </div>
            <a className="hero-team" href="/about/">Meet our {teamHeadcount}-person team</a>
          </div>
          <figure className="hero-image">
            <img src="/images/studio-workspace.webp" width={1440} height={960} alt="Illustrative studio workspace with a designer reviewing a website layout" />
          </figure>
        </div>
      </section>

      <section className="container section" aria-labelledby="capabilities-heading">
        <div className="section-heading"><div><p className="eyebrow">Expertise</p><h2 id="capabilities-heading">What we build</h2></div></div>
        <div className="tile-grid">
          {capabilities.map(({ icon: Icon, title, copy, href, label }) => (
            <article className="tile" key={title}>
              <span className="tile-icon"><Icon size={23} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{copy}</p><a className="project-link" href={href}>{label}</a>
            </article>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="featured-section" aria-labelledby="featured-heading">
          <div className="container section">
            <div className="section-heading">
              <div><p className="eyebrow">Portfolio</p><h2 id="featured-heading">Selected work</h2></div>
              <a className="button button-outline" href="/work/">View all projects</a>
            </div>
            <div className="work-grid">{featured.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
          </div>
        </section>
      )}
      <ContactPrompt />
    </>
  );
}
