import type { Connect } from "vite";

export function resolveEnquiryFile(root: string, configuredPath?: string): string;

export function enquiryMiddleware(options: {
  filePath: string;
  projectIds: readonly string[];
}): Connect.NextHandleFunction;
