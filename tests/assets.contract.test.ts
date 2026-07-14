import { readFileSync } from "node:fs";
import { extname, relative } from "node:path";
import { describe, expect, it } from "vitest";
import {
  APPROVED_FIREBASE_SPEC,
  APPROVED_REMOVED_MEDIA_EXTENSIONS,
} from "./helpers/approved-spec";
import { exists, fileSize, listFiles, parseJson, readText } from "./helpers/repository";

const distFiles = listFiles("dist");
const textArtifacts = distFiles.filter((path) => /\.(css|html|js)$/i.test(path));
const builtText = textArtifacts.map((path) => readFileSync(path, "utf8")).join("\n");
const deployableExtension =
  "(?:avif|css|gif|html|ico|jpe?g|js|mp4|otf|png|svg|ttf|webm|webp|woff2?)";
const rootAssetReferences = new Set(
  [...builtText.matchAll(new RegExp(
    `\\/[A-Za-z0-9_./-]+\\.${deployableExtension}(?:[?#][^"'()\\s]*)?`,
    "gi",
  ))]
    .map(([reference]) => reference.split(/[?#]/)[0])
    .filter((reference) => !reference.startsWith("//")),
);

type ViteManifestEntry = {
  file: string;
  css?: string[];
  assets?: string[];
};

function parseViteManifest(): Record<string, ViteManifestEntry> {
  const path = "dist/.vite/manifest.json";
  const text = readText(path);
  if (!text.trim()) {
    throw new Error(`${path} must contain a non-empty JSON object`);
  }
  const parsed = parseJson(path, text);
  if (Array.isArray(parsed) || parsed === null) {
    throw new Error(`${path} must contain a JSON object`);
  }

  return Object.fromEntries(Object.entries(parsed).map(([key, value]) => {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new Error(`${path} entry "${key}" must be an object`);
    }
    const entry = value as Record<string, unknown>;
    if (typeof entry.file !== "string" || entry.file.length === 0) {
      throw new Error(`${path} entry "${key}" must have a non-empty file`);
    }
    for (const field of ["css", "assets"] as const) {
      const paths = entry[field];
      if (paths !== undefined && (
        !Array.isArray(paths) ||
        paths.some((item) => typeof item !== "string" || item.length === 0)
      )) {
        throw new Error(`${path} entry "${key}" has an invalid ${field} array`);
      }
    }
    return [key, {
      file: entry.file as string,
      css: entry.css as string[] | undefined,
      assets: entry.assets as string[] | undefined,
    }];
  }));
}

describe("complete built Firebase artifact contract", () => {
  it("runs after a Vite build containing generated HTML, JavaScript, and CSS", () => {
    expect(exists("dist/index.html")).toBe(true);
    const emittedExtensions = new Set(distFiles.map((path) => extname(path)));
    expect(emittedExtensions.has(".html")).toBe(true);
    expect(emittedExtensions.has(".js")).toBe(true);
    expect(emittedExtensions.has(".css")).toBe(true);
  });

  it("resolves root references emitted through markup, CSS, imports, and dynamic code", () => {
    const missing = [...rootAssetReferences]
      .filter((path) => !exists(`dist${path}`))
      .map((path) => relative(process.cwd(), `dist${path}`));

    expect(missing, "Every emitted local reference must resolve inside dist").toEqual([]);
  });

  it("uses Vite manifest metadata as the immutable dist/assets authority", () => {
    expect(
      exists("dist/.vite/manifest.json"),
      "Vite build.manifest must emit dist/.vite/manifest.json",
    ).toBe(true);

    const manifest = parseViteManifest();
    const manifestOutputs = new Set(
      Object.values(manifest).flatMap(({ file, css = [], assets = [] }) => [
        file,
        ...css,
        ...assets,
      ]),
    );
    const immutableAssets = distFiles
      .map((path) => relative(process.cwd(), path).replaceAll("\\", "/"))
      .filter((path) => path.startsWith("dist/assets/"))
      .map((path) => path.slice("dist/".length));
    const untrackedAssets = immutableAssets.filter((path) => !manifestOutputs.has(path));

    expect(immutableAssets.length).toBeGreaterThan(0);
    expect(
      untrackedAssets,
      "Every immutable /assets/ file must be referenced by Vite manifest metadata",
    ).toEqual([]);
  });

  it("keeps stable public assets outside immutable dist/assets", () => {
    expect(exists("dist/dotclass-icon.svg")).toBe(true);
    expect(exists("dist/dotclass-icon.png")).toBe(true);
    expect(exists("dist/dotclass-logo.svg")).toBe(true);
    expect(exists("dist/dotclass-logo.png")).toBe(true);
    expect(exists("dist/dotclasslogo.svg")).toBe(false);
    expect(exists("dist/assets/dotclass-icon.svg")).toBe(false);
    expect(exists("dist/assets/dotclass-logo.svg")).toBe(false);
  });

  it("keeps the entire uncompressed Firebase dist below 2,000,000 bytes", () => {
    const totalBytes = distFiles.reduce(
      (total, path) => total + fileSize(relative(process.cwd(), path)),
      0,
    );

    expect(totalBytes, "Complete uncompressed dist budget exceeded").toBeLessThan(
      APPROVED_FIREBASE_SPEC.maxUncompressedDistBytes,
    );
  });

  it("removes the approved heavy hero video from deployed artifacts", () => {
    const heavyMedia = distFiles
      .filter((path) => APPROVED_REMOVED_MEDIA_EXTENSIONS.includes(
        extname(path).toLowerCase() as ".mp4" | ".webm",
      ))
      .map((path) => relative(process.cwd(), path));
    expect(heavyMedia).toEqual([]);
  });
});
