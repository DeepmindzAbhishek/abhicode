import { ContactPrompt } from "../components/PageIntro";
import { studio } from "../content/studio";
import { founder, teamGroups, teamHeadcount } from "../content/team";

export function AboutPage() {
  return (
    <>
      <header className="page-intro">
        <div className="container about-intro">
          <div>
            <p className="eyebrow">About us</p>
            <h1>Meet {studio.name}.</h1>
            <p className="intro-copy">We’re a {teamHeadcount}-person team building custom software, AI, and automation for complex operations.</p>
            <div className="intro-actions">
              <a className="button" href="/work/">Explore our work</a>
              <a className="button button-outline" href="/process/">See how we work</a>
            </div>
          </div>
          <figure className="about-photo">
            <img src="/images/about-workspace.webp" width={1440} height={960}
              alt="Hands around a studio table with a laptop and sketched interface layouts" />
            <figcaption>AI-generated studio illustration</figcaption>
          </figure>
        </div>
      </header>

      <section className="container section" aria-labelledby="team-heading">
        <div className="section-heading"><h2 id="team-heading">Our team</h2></div>
        <article className="tile team-lead">
          <h3>{founder.name ?? founder.title}</h3>
          {founder.name && <p>{founder.title}</p>}
          <p>{founder.description}</p>
        </article>
        <div className="tile-grid">
          {teamGroups.map(({ title, members }) => (
            <section className="tile" key={title}>
              <h3>{title}</h3>
              <dl className="team-roles">
                {members.map((member) => (
                  <div key={member.id}>
                    <dt>{member.name ? `${member.name} · ${member.title}` : member.title}</dt>
                    <dd>{member.description}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </section>
      <ContactPrompt />
    </>
  );
}
