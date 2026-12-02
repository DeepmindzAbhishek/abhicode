import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";

const endpoint = "/api/enquiries";
const maxBodyBytes = 12 * 1024;

export function resolveEnquiryFile(root, configuredPath) {
  const destination = resolve(root, configuredPath || ".private/enquiries.jsonl");
  const localPath = relative(root, destination);
  if (!isAbsolute(localPath) && localPath !== ".." && !localPath.startsWith(`..${sep}`)
    && !localPath.startsWith(`.private${sep}`)) {
    throw new Error("Store enquiries inside .private/ or outside the website checkout.");
  }
  return destination;
}

function reply(response, status, message) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify({ message }));
}

function textField(value, limit) {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length <= limit ? text : undefined;
}

export function enquiryMiddleware({ filePath, projectIds }) {
  const destination = resolve(filePath);
  const knownProjects = new Set(projectIds);
  let pendingWrite = Promise.resolve();

  return async (request, response, next) => {
    if (request.url?.split("?", 1)[0] !== endpoint) return next();

    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return reply(response, 405, "Use POST to submit an enquiry.");
    }
    if (request.headers["sec-fetch-site"] === "cross-site") {
      return reply(response, 403, "Please submit from the contact page.");
    }
    if (request.headers["content-type"]?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
      return reply(response, 415, "Send the enquiry as JSON.");
    }
    if (Number(request.headers["content-length"]) > maxBodyBytes) {
      return reply(response, 413, "The enquiry is too long.");
    }

    let input;
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        size += chunk.length;
        if (size > maxBodyBytes) {
          request.resume();
          return reply(response, 413, "The enquiry is too long.");
        }
        chunks.push(chunk);
      }
      input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return reply(response, 400, "Please submit a valid enquiry.");
    }

    const name = textField(input?.name, 100);
    const email = textField(input?.email, 254);
    const project = textField(input?.project, 1500);
    const projectId = textField(input?.projectId, 120);
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !project) {
      return reply(response, 400, "Enter your name, a valid email address, and project details.");
    }
    if (input?.companyWebsite) return reply(response, 201, "Request received.");

    const entry = {
      id: randomUUID(),
      receivedAt: new Date().toISOString(),
      name,
      email,
      project,
      projectId: knownProjects.has(projectId) ? projectId : null,
    };

    const write = pendingWrite.then(async () => {
      await mkdir(dirname(destination), { recursive: true, mode: 0o700 });
      await appendFile(destination, JSON.stringify(entry) + "\n", { encoding: "utf8", mode: 0o600, flush: true });
    });
    pendingWrite = write.catch(() => {});

    try {
      await write;
      return reply(response, 201, "Request received.");
    } catch (error) {
      console.error("Could not save enquiry:", error.code ?? error.name);
      return reply(response, 503, "We couldn’t save your request. Please try again.");
    }
  };
}
