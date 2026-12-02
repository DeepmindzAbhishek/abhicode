import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { pageTitle, routes } from "./content/site";
import "./styles.css";

const path = `${window.location.pathname.replace(/\/+$/, "")}/`;
const previousSections: Record<string, string> = {
  "#work": "/work/",
  "#services": "/expertise/",
  "#industries": "/industries/",
  "#process": "/process/",
  "#contact": "/contact/",
};
const redirect = path === "/" ? previousSections[window.location.hash] : undefined;

if (redirect) {
  window.location.replace(redirect);
} else {
  const title = routes.find((route) => route.path === path)?.title ?? "Page not found";
  document.title = pageTitle(title);
  createRoot(document.getElementById("root")!).render(
    <StrictMode><App path={path} /></StrictMode>,
  );
}
