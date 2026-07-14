import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

export function exists(relativePath: string): boolean {
  return existsSync(resolve(root, relativePath));
}

export function readText(relativePath: string): string {
  const path = resolve(root, relativePath);
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

export function parseJson(relativePath: string, text: string): Record<string, unknown> {
  if (!text) return {};

  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch (error) {
    const detail = error instanceof Error ? error.message : "unknown parse error";
    throw new Error(`Malformed JSON at ${relativePath}: ${detail}`);
  }
}

export function readJson(relativePath: string): Record<string, unknown> {
  return parseJson(relativePath, readText(relativePath));
}

export function fileSize(relativePath: string): number {
  const path = resolve(root, relativePath);
  return existsSync(path) ? statSync(path).size : 0;
}

export function listFiles(relativeDirectory: string): string[] {
  const start = resolve(root, relativeDirectory);
  if (!existsSync(start)) return [];

  return readdirSync(start, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => resolve(entry.parentPath, entry.name));
}
