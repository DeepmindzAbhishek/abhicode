import { useRef, useState, type MouseEvent } from "react";
import { Asterisk, Menu, X } from "lucide-react";
import { pages } from "../content/site";
import { studio } from "../content/studio";

const primaryPages = pages.filter(({ path }) => path !== "/" && path !== "/contact/");

export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label={`${studio.name} home`}>
      <span className="brand-mark"><Asterisk size={23} aria-hidden="true" /></span>
      {studio.name}
    </a>
  );
}

export function SiteHeader({ currentPath }: { currentPath: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function handleNavigation(event: MouseEvent<HTMLAnchorElement>, path: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    setMenuOpen(false);

    if (currentPath === path) {
      event.preventDefault();
      if (menuOpen) document.getElementById("main-content")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="container header-inner">
        <Wordmark />
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={menuOpen}
          aria-controls="site-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" aria-label="Main navigation" className={menuOpen ? "site-nav is-open" : "site-nav"}>
          {primaryPages.map(({ path, title }) => (
            <a key={path} href={path}
              aria-current={currentPath === path ? "page" : currentPath.startsWith(path) ? "location" : undefined}
              onClick={(event) => handleNavigation(event, path)}>{title}</a>
          ))}
          <a className="button button-small" href="/contact/"
            aria-current={currentPath === "/contact/" ? "page" : undefined}
            onClick={(event) => handleNavigation(event, "/contact/")}>Let’s talk</a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div><Wordmark /><p>Independent software and AI engineering studio.</p></div>
        <nav aria-label="Footer navigation">
          {pages.filter(({ path }) => path !== "/").map(({ path, title }) => (
            <a key={path} href={path}>{title}</a>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} {studio.name}</small>
      </div>
    </footer>
  );
}
