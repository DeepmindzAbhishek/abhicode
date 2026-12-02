import { useState } from "react";
import { Boxes, Check, Search } from "lucide-react";
import { projectPath } from "../content/site";
import { projects } from "../content/studio";
import { ContactPrompt, PageIntro } from "../components/PageIntro";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="project-top">
        <span className="tile-icon"><Boxes size={22} aria-hidden="true" /></span>
        <span className="status-label" data-status={project.status}>{project.status}</span>
      </div>
      <p className="project-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <a className="project-link" href={projectPath(project.id)} aria-label={`Read project brief for ${project.title}`}>Read project brief</a>
    </article>
  );
}

const statuses = [...new Set(projects.map(({ status }) => status))];

export function WorkPage() {
  const params = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [status, setStatus] = useState(() => statuses.find((item) => item === params.get("status")) ?? "");
  const term = query.trim().toLocaleLowerCase();

  const visible = projects.filter((project) =>
    (!status || project.status === status) &&
    [project.title, project.category, project.summary, ...project.deliverables]
      .some((field) => field.toLocaleLowerCase().includes(term)),
  );

  function updateFilters(nextQuery: string, nextStatus: string) {
    setQuery(nextQuery);
    setStatus(nextStatus);
    const filters = new URLSearchParams();
    if (nextQuery.trim()) filters.set("q", nextQuery.trim());
    if (nextStatus) filters.set("status", nextStatus);
    const search = filters.toString();
    window.history.replaceState(null, "", search ? `/work/?${search}` : "/work/");
  }

  return (
    <>
      <PageIntro section="Portfolio" title="Explore our work."
        description="Browse engineering experience and products in development. Each brief explains the problem, our approach, and the project scope." />
      <section className="container section directory" aria-label="Project library">
        <div className="filter-bar">
          <label className="search-field">Search projects
            <span><Search size={19} aria-hidden="true" /><input type="search" value={query}
              onChange={(event) => updateFilters(event.target.value, status)} placeholder="Try voice AI or automation" /></span>
          </label>
          <label className="status-field">Project status
            <select value={status} onChange={(event) => updateFilters(query, event.target.value)}>
              <option value="">All statuses</option>
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <p className="result-count" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
        {visible.length > 0 ? (
          <div className="work-grid">{visible.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        ) : (
          <div className="empty-state"><h2>No matching projects</h2><p>Try a different keyword or clear your filters.</p>
            <button className="button button-outline" type="button" onClick={() => updateFilters("", "")}>Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  return (
    <>
      <PageIntro section={project.category} title={project.title} description={project.summary}>
        <div className="intro-actions"><a href="/work/" className="button button-outline">All projects</a>
          <span className="status-label" data-status={project.status}>{project.status}</span></div>
      </PageIntro>
      <div className="container section brief-layout">
        <div className="brief-copy">
          <section><h2>The problem</h2><p>{project.brief}</p></section>
          <section><h2>The approach</h2><p>{project.approach}</p></section>
        </div>
        <section className="brief-scope"><h2>Project scope</h2>
          <ul>{project.deliverables.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
        </section>
      </div>
      <ContactPrompt title="Working on something similar?" projectId={project.id} />
    </>
  );
}
