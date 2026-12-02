import { ContactPrompt, PageIntro } from "../components/PageIntro";
import { studio } from "../content/studio";
import { founder, teamHeadcount, teamRoles } from "../content/team";

export function AboutPage() {
  return (
    <>
      <PageIntro section="About Us" title={`Meet the team behind ${studio.name}.`}
        description={`We’re a ${teamHeadcount}-person freelance team building custom software, applied AI, and automation. Engineering, design, QA, and project management work together from discovery to launch.`}>
        <div className="intro-actions">
          <a className="button" href="/work/">Explore our work</a>
          <a className="button button-outline" href="/process/">See how we work</a>
        </div>
      </PageIntro>

      <section className="container section" aria-labelledby="team-heading">
        <div className="section-heading"><h2 id="team-heading">Our team</h2></div>
        <article className="tile team-lead">
          <h3>{founder.title}</h3><p>{founder.description}</p>
        </article>
        <div className="tile-grid team-grid">
          {teamRoles.map(({ headcount, title, description }) => (
            <article className="tile" key={title}>
              <h3>{headcount} {title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactPrompt />
    </>
  );
}
