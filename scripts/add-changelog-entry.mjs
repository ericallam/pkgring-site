#!/usr/bin/env node
// Inserts a new entry at the top of CHANGELOG.md.
//
// Inputs (env):
//   VERSION
//   IS_LATEST       — "true" / "false"
//   SOURCE_BRANCH   — main or release/X.Y.x
//   RELEASE_URL     — link to the GitHub release
//   BODY            — markdown body of the release notes (already rendered)
//
// Output: writes the updated CHANGELOG.md in place.

import { readFileSync, writeFileSync } from "node:fs";

const version = process.env.VERSION;
const isLatest = process.env.IS_LATEST === "true";
const sourceBranch = process.env.SOURCE_BRANCH ?? "main";
const releaseUrl = process.env.RELEASE_URL ?? "";
const body = (process.env.BODY ?? "").trim();

if (!version) {
  console.error("VERSION env var required");
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const lineMatch = sourceBranch.match(/^release\/(\d+\.\d+)\.x$/);
const isLineRelease = !!lineMatch;

const lines = [];
lines.push(`## v${version} — ${today}`);
lines.push("");

if (!isLatest) {
  lines.push(
    `> Released on the **${lineMatch ? lineMatch[1] : "?"}.x** line. Not the latest version. ` +
      `Pin via \`@pkgring/core@release-${lineMatch ? lineMatch[1] : "?"}\`.`
  );
  lines.push("");
} else if (isLineRelease) {
  lines.push(
    `> Released from \`${sourceBranch}\`. Higher than current latest, so this is now the published \`latest\`.`
  );
  lines.push("");
}

if (body) {
  // Strip the H1 from the release body if present (we have our own heading).
  const stripped = body.replace(/^#\s+pkgring v[\d.]+\s*\n/, "").trim();
  lines.push(stripped);
  lines.push("");
}

if (releaseUrl) {
  lines.push(`[GitHub release →](${releaseUrl})`);
  lines.push("");
}

const newEntry = lines.join("\n");
const marker = "<!-- entries inserted below this marker by scripts/add-changelog-entry.mjs -->";
const current = readFileSync("CHANGELOG.md", "utf8");

if (!current.includes(marker)) {
  console.error("CHANGELOG.md is missing the insertion marker; refusing to clobber it.");
  process.exit(1);
}

// Skip if this version is already in the changelog (idempotent).
if (current.includes(`## v${version}`)) {
  console.log(`v${version} already in CHANGELOG.md, no-op.`);
  process.exit(0);
}

const updated = current.replace(marker, `${marker}\n\n${newEntry}`);
writeFileSync("CHANGELOG.md", updated);
console.log(`Inserted v${version} entry.`);
