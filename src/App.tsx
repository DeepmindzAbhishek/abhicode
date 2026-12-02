import { SiteFooter, SiteHeader } from "./components/SiteHeader";
import { ContactSection } from "./components/ContactSection";
import { PageIntro } from "./components/PageIntro";
import { projectPath } from "./content/site";
import { projects } from "./content/studio";
import { AboutPage } from "./pages/About";
import { AIPage, ExpertisePage, IndustriesPage, ProcessPage } from "./pages/Capabilities";
import { HomePage } from "./pages/Home";
import { ProjectPage, WorkPage } from "./pages/Work";

const pageComponents: Record<string, () => React.JSX.Element> = {
  "/": HomePage,
  "/work/": WorkPage,
  "/expertise/": ExpertisePage,
  "/ai/": AIPage,
  "/industries/": IndustriesPage,
  "/process/": ProcessPage,
  "/about/": AboutPage,
  "/contact/": ContactSection,
};

function PageContent({ path }: { path: string }) {
  const Page = pageComponents[path];
  if (Page) return <Page />;

  const project = projects.find(({ id }) => projectPath(id) === path);
  if (project) return <ProjectPage project={project} />;

  return (
    <PageIntro section="404" title="Page not found." description="The address may have changed.">
      <div className="intro-actions"><a href="/" className="button">Back to home</a></div>
    </PageIntro>
  );
}

export default function App({ path }: { path: string }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader currentPath={path} />
      <main id="main-content" tabIndex={-1}><PageContent path={path} /></main>
      <SiteFooter />
    </>
  );
}
