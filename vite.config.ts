import { defineConfig, loadEnv, normalizePath, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { pageTitle, routes } from "./src/content/site";
import { projects } from "./src/content/studio";
import { enquiryMiddleware, resolveEnquiryFile } from "./server/enquiries.mjs";

function enquiries(): Plugin {
  let middleware: ReturnType<typeof enquiryMiddleware>;

  return {
    name: "abicode-enquiries",
    configResolved(config) {
      const env = loadEnv(config.mode, config.envDir, "ABHICODE_");
      const filePath = resolveEnquiryFile(config.root, env.ABHICODE_ENQUIRY_FILE);
      config.server.fs.deny.push("**/.private/**", normalizePath(filePath));
      middleware = enquiryMiddleware({
        filePath,
        projectIds: projects.map(({ id }) => id),
      });
    },
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function staticPages(): Plugin {
  return {
    name: "abicode-static-pages",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const entry = bundle["index.html"];
        if (entry?.type !== "asset" || typeof entry.source !== "string") {
          this.error("Can't generate page entry points without index.html.");
        }

        const template = entry.source;
        for (const { path, title, description } of routes) {
          const escapedTitle = escapeHtml(pageTitle(title));
          const escapedDescription = escapeHtml(description);
          const source = template.replace(/<title>[^<]*<\/title>/, () => `<title>${escapedTitle}</title>`)
            .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix: string) => prefix + escapedTitle)
            .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g,
              (_, prefix: string) => prefix + escapedDescription);

          if (path === "/") entry.source = source;
          else this.emitFile({ type: "asset", fileName: `${path.slice(1)}index.html`, source });
        }
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPages(), enquiries()],
  preview: {
    port: 4173,
    allowedHosts: ["abhicode.in"],
  },
});
