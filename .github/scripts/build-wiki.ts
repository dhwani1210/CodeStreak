/**
 * Build the wiki Design page, Home page and sidebar from Docs/design/*.md.
 *
 * Usage: node .github/scripts/build-wiki.ts <repo_root> <wiki_dir> <owner/repo> <commit_sha>
 *
 * Runs with Node 24+, which strips TypeScript types natively: no install step,
 * no package.json, no build. Keep to erasable syntax (no enums, namespaces or
 * parameter properties) so Node can run it as-is.
 *
 * After building, checks every link and exits 1 if any anchor, wiki page or
 * repo file is missing.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

// [file in Docs/design/, wiki section heading]. Order = order on the Design page.
const SECTIONS: ReadonlyArray<readonly [file: string, title: string]> = [
  ["user-stories.md", "User Stories & Acceptance"],
  ["architecture.md", "Architecture & Components"],
  ["Data-content.md", "Data & Content"],
  ["risks-constraints.md", "Risks & Constraints"],
];
const DOCS_DIR = "Docs/design";
const PAGES = ["Design.md", "Home.md", "_Sidebar.md"] as const;

/** Approximate GitHub's heading anchors: lowercase, drop punctuation, spaces -> '-'. */
function anchor(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, "")
    .replaceAll(" ", "-");
}

/** Point relative links at wiki anchors (other design docs) or full repo URLs. */
function rewriteLinks(text: string, repo: string, sha: string): string {
  const byFile = new Map(SECTIONS.map(([name, title]) => [name, anchor(title)]));

  return text.replace(/(?<!!)\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label: string, target: string) => {
    if (/^(https?:|mailto:|#)/.test(target)) return whole;
    const hash = target.indexOf("#");
    const file = hash === -1 ? target : target.slice(0, hash);
    const frag = hash === -1 ? "" : target.slice(hash + 1);
    const section = byFile.get(file);
    if (section !== undefined) {
      // Another design doc -> its section on the Design page, or the heading it named.
      return `[${label}](#${frag || section})`;
    }
    let resolved = path.posix.normalize(path.posix.join(DOCS_DIR, file));
    // A path that climbs above the repo root (e.g. ../../Docs/x) was written
    // relative to GitHub's /blob/<branch>/ URL; keep only the repo part.
    while (resolved.startsWith("../")) resolved = resolved.slice(3);
    const url = `https://github.com/${repo}/blob/${sha}/${resolved}`;
    return `[${label}](${url}${frag ? "#" + frag : ""})`;
  });
}

/** Drop the doc's own H1 and push every other heading down one level. */
function demoteHeadings(text: string): string {
  const out: string[] = [];
  let inFence = false;
  let droppedH1 = false;
  for (let line of text.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
    } else if (!inFence && /^#{1,5} /.test(line)) {
      if (line.startsWith("# ") && !droppedH1) {
        droppedH1 = true;
        continue;
      }
      line = "#" + line;
    }
    out.push(line);
  }
  return out.join("\n").trim();
}

/** All anchors GitHub would give the headings, with -1, -2... for repeats. */
function headingAnchors(markdown: string): Set<string> {
  const seen = new Map<string, number>();
  const anchors = new Set<string>();
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    const m = inFence ? null : /^#{1,6} (.+)$/.exec(line);
    if (m) {
      const base = anchor(m[1]);
      const n = seen.get(base) ?? 0;
      anchors.add(n === 0 ? base : `${base}-${n}`);
      seen.set(base, n + 1);
    }
  }
  return anchors;
}

function checkLinks(repoRoot: string, wikiDir: string, repo: string, sha: string): string[] {
  const anchors = headingAnchors(readFileSync(path.join(wikiDir, "Design.md"), "utf8"));
  const wikiPages = new Set(
    readdirSync(wikiDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.slice(0, -3)),
  );
  const blob = `https://github.com/${repo}/blob/${sha}/`;
  const problems: string[] = [];

  for (const page of PAGES) {
    const text = readFileSync(path.join(wikiDir, page), "utf8");
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      let ok: boolean;
      if (target.startsWith("#")) {
        ok = page === "Design.md" && anchors.has(target.slice(1));
      } else if (target.startsWith("./Design#")) {
        ok = anchors.has(target.split("#").slice(1).join("#"));
      } else if (target.startsWith(blob)) {
        const repoPath = decodeURIComponent(target.slice(blob.length).split("#")[0]);
        ok = existsSync(path.join(repoRoot, repoPath));
      } else if (/^(https?:|mailto:)/.test(target)) {
        ok = true; // external; not checked
      } else {
        const name = target.startsWith("./") ? target.slice(2) : target;
        ok = wikiPages.has(name.split("#")[0]);
      }
      if (!ok) problems.push(`${page}: ${target}`);
    }
    for (const [, target] of text.matchAll(/\[\[([^\]|]+)\]\]/g)) {
      if (!wikiPages.has(target.replaceAll(" ", "-"))) problems.push(`${page}: [[${target}]]`);
    }
  }
  return problems;
}

function build(repoRoot: string, wikiDir: string, repo: string, sha: string): void {
  const design = [
    "# Design",
    "",
    `_Generated from [\`Docs/design/\`](https://github.com/${repo}/tree/main/Docs/design) ` +
      "by the wiki sync workflow. Edit the files in the repo, not this page._",
  ];
  const nav: Array<[title: string, link: string]> = [];
  for (const [name, title] of SECTIONS) {
    const src = path.join(repoRoot, DOCS_DIR, name);
    if (!existsSync(src)) {
      console.error(`Missing ${src}; update SECTIONS in ${import.meta.filename}`);
      process.exit(1);
    }
    const body = rewriteLinks(demoteHeadings(readFileSync(src, "utf8")), repo, sha);
    const permalink = `https://github.com/${repo}/blob/${sha}/${DOCS_DIR}/${name}`;
    design.push("", `## ${title}`, "", body, "", `_Source: [repo version at this commit](${permalink})_`);
    nav.push([title, `./Design#${anchor(title)}`]);
  }

  const home = [
    "# Project Wiki",
    "",
    "## Design (jump to sections)",
    ...nav.map(([t, link]) => `- [${t}](${link})`),
    "",
    "## Proposal",
    "- [Proposal](Proposal) (placeholder for Week 6)",
  ];

  const sidebar = [
    "- [[Home]]",
    "- [[Design]]",
    ...nav.map(([t, link]) => `  - [${t}](${link})`),
    "- [[Proposal]]",
  ];

  const pages: Record<(typeof PAGES)[number], string[]> = {
    "Design.md": design,
    "Home.md": home,
    "_Sidebar.md": sidebar,
  };
  for (const [filename, lines] of Object.entries(pages)) {
    writeFileSync(path.join(wikiDir, filename), lines.join("\n") + "\n", "utf8");
  }
}

const args = process.argv.slice(2);
if (args.length !== 4) {
  console.error("Usage: node .github/scripts/build-wiki.ts <repo_root> <wiki_dir> <owner/repo> <commit_sha>");
  process.exit(1);
}
const [root, wiki, repoName, commit] = args;
build(root, wiki, repoName, commit);
const broken = checkLinks(root, wiki, repoName, commit);
if (broken.length > 0) {
  console.log("Broken links:\n  " + broken.join("\n  "));
  process.exit(1);
}
console.log("All wiki links resolve.");
