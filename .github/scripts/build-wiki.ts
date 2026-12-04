/**
 * Build the wiki Design and Proposal pages, Home page and sidebar from Docs/design/.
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

// ---------------------------------------------------------------------------
// Page contents
// ---------------------------------------------------------------------------

/**
 * One file on a wiki page.
 * - `num` set: the file gets its own sub-heading "<num> <file's H1>" (use "" for no number).
 * - `num` unset: the file's body sits directly under the section heading
 *   (single-file sections and section intros).
 */
type Part = { file: string; num?: string };
type Section = { title: string; parts: Part[] };
type Page = {
  name: "Design" | "Proposal";
  dir: string; // repo folder the part paths are relative to
  header: (repo: string) => string[];
  sections: Section[];
};

const DESIGN: Page = {
  name: "Design",
  dir: "Docs/design",
  header: (repo) => [
    "# Design",
    "",
    `_Generated from [\`Docs/design/\`](https://github.com/${repo}/tree/main/Docs/design) ` +
      "by the wiki sync workflow. Edit the files in the repo, not this page._",
  ],
  // Order = order on the Design page.
  sections: [
    { title: "User Stories & Acceptance", parts: [{ file: "user-stories.md" }] },
    { title: "Architecture & Components", parts: [{ file: "architecture.md" }] },
    { title: "Data & Content", parts: [{ file: "Data-content.md" }] },
    { title: "Risks & Constraints", parts: [{ file: "risks-constraints.md" }] },
  ],
};

// Title block and team from the top of the proposal PDF (student numbers left out on purpose).
const PROPOSAL_INTRO = (repo: string) => [
  "**A+ Monsters — DIGT1161 Design Proposal: CodeStreak**",
  "",
  "- **Course:** DIGT1161 Communication & Teamwork in Software Development",
  "- **Team:** A+ Monsters · **Product:** CodeStreak (code review app)",
  `- **Repo:** [github.com/${repo}](https://github.com/${repo}) · **Term:** Fall 2026 – Winter 2027`,
  "- **Version:** 1.0 (Final) · **Due:** December 4, 2026",
  "",
  "| Name | Starting role |",
  "| --- | --- |",
  "| Dhwani Patel | PM / Facilitator / Documentation |",
  "| Yuhong (Cedric) Lin | QA / Reviewer |",
  "| Yvonne Lu (Yve) | Dev / Prototype lead |",
  "| Nicole Gililov | Design / Architecture (design proposal lead) |",
];

const PROPOSAL: Page = {
  name: "Proposal",
  dir: "Docs/design/proposal",
  header: (repo) => [
    "# Proposal",
    "",
    `_Generated from [\`Docs/design/proposal/\`](https://github.com/${repo}/tree/main/Docs/design/proposal) ` +
      "by the wiki sync workflow. Edit the files in the repo, not this page._",
    "",
    ...PROPOSAL_INTRO(repo),
  ],
  sections: [
    { title: "0) Revision History", parts: [{ file: "revision-history.md" }] },
    {
      title: "1) Project Overview",
      parts: [
        { file: "project-overview/executive-summary.md", num: "" },
        { file: "project-overview/problem-statement.md", num: "1.1" },
        { file: "project-overview/users-context.md", num: "1.2" },
        { file: "project-overview/value-proposition.md", num: "1.3" },
        { file: "project-overview/goals-non-goals.md", num: "1.4" },
        { file: "project-overview/problem-space-personas.md", num: "1.5" },
        { file: "project-overview/creative-problem-solving.md", num: "1.6" },
      ],
    },
    {
      title: "2) Requirements",
      parts: [
        { file: "requirements/user-stories.md", num: "2.1" },
        { file: "requirements/acceptance-criteria.md", num: "2.2" },
        { file: "requirements/assumptions-constraints.md", num: "2.3" },
      ],
    },
    {
      title: "3) Figma Design",
      parts: [
        { file: "figma-design/overview.md" },
        { file: "figma-design/figma-links.md", num: "3.1" },
        { file: "figma-design/screen-inventory.md", num: "3.2" },
        { file: "figma-design/user-journeys.md", num: "3.3" },
        { file: "figma-design/accessibility-in-design.md", num: "3.4" },
      ],
    },
    {
      title: "4) Information Architecture & Data",
      parts: [
        { file: "information-architecture/sitemap-navigation.md", num: "4.1" },
        { file: "information-architecture/data-model.md", num: "4.2" },
      ],
    },
    {
      title: "5) UI Specifications",
      parts: [
        { file: "ui-specifications/screen-layouts.md", num: "5.1" },
        { file: "ui-specifications/style-guide.md", num: "5.2" },
      ],
    },
    {
      title: "6) Interaction Design",
      parts: [
        { file: "interaction-design/states-behaviours.md", num: "6.1" },
        { file: "interaction-design/microcopy.md", num: "6.2" },
      ],
    },
    {
      title: "7) System Overview",
      parts: [
        { file: "system-overview/architecture.md", num: "7.1" },
        { file: "system-overview/external-services.md", num: "7.2" },
      ],
    },
    {
      title: "8) GitHub Workflow (Course Conventions) & Team Roles",
      parts: [
        { file: "team-workflow/overview.md" },
        { file: "team-workflow/roles-workload.md", num: "8.1" },
        { file: "team-workflow/communication-plan.md", num: "8.2" },
        { file: "team-workflow/github-workflow.md", num: "8.3" },
      ],
    },
    {
      title: "9) Testing Plan",
      parts: [
        { file: "testing-plan/usability-checks.md", num: "9.1" },
        { file: "testing-plan/functional-checks.md", num: "9.2" },
      ],
    },
    { title: "10) Accessibility & Inclusion", parts: [{ file: "accessibility-inclusion.md" }] },
    { title: "11) Risks & Mitigations", parts: [{ file: "risks-mitigations.md" }] },
    {
      title: "12) Milestones & Project Plan",
      parts: [
        { file: "milestones-plan/overview.md" },
        { file: "milestones-plan/milestones.md", num: "12.1" },
        { file: "milestones-plan/design-phase-tasks.md", num: "12.2" },
        { file: "milestones-plan/build-1-plan.md", num: "12.3" },
      ],
    },
    { title: "13) Submission Checklist", parts: [{ file: "submission-checklist.md" }] },
    { title: "Appendix A) Glossary", parts: [{ file: "appendix/glossary.md" }] },
    { title: "Appendix B) AI-Assistance Disclosure", parts: [{ file: "appendix/ai-disclosure.md" }] },
    { title: "Appendix C) References", parts: [{ file: "appendix/references.md" }] },
    { title: "Appendix D) Course Alignment & Ethics", parts: [{ file: "appendix/course-alignment-ethics.md" }] },
  ],
};

const WIKI_PAGES = [DESIGN, PROPOSAL];
const PAGES = ["Design.md", "Proposal.md", "Home.md", "_Sidebar.md"] as const;

// ---------------------------------------------------------------------------
// Markdown helpers
// ---------------------------------------------------------------------------

/** Approximate GitHub's heading anchors: lowercase, drop punctuation, spaces -> '-'. */
function anchor(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, "")
    .replaceAll(" ", "-");
}

/** The file's first H1, outside code fences. */
function firstH1(text: string): string {
  let inFence = false;
  for (const line of text.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) inFence = !inFence;
    else if (!inFence && line.startsWith("# ")) return line.slice(2).trim();
  }
  return "";
}

/** Drop the doc's own H1 and push every other heading down `levels` levels (max H6). */
function demoteHeadings(text: string, levels: number): string {
  const out: string[] = [];
  let inFence = false;
  let droppedH1 = false;
  for (let line of text.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
    } else if (!inFence && /^#{1,6} /.test(line)) {
      if (line.startsWith("# ") && !droppedH1) {
        droppedH1 = true;
        continue;
      }
      const depth = Math.min(line.indexOf(" ") + levels, 6);
      line = "#".repeat(depth) + line.slice(line.indexOf(" "));
    }
    out.push(line);
  }
  return out.join("\n").trim();
}

/** All anchors GitHub would give the headings, in order, with -1, -2... for repeats. */
function headingAnchorList(markdown: string): Array<[line: number, anchor: string]> {
  const seen = new Map<string, number>();
  const list: Array<[number, string]> = [];
  let inFence = false;
  markdown.split("\n").forEach((line, i) => {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      return;
    }
    const m = inFence ? null : /^#{1,6} (.+)$/.exec(line);
    if (m) {
      const base = anchor(m[1]);
      const n = seen.get(base) ?? 0;
      list.push([i, n === 0 ? base : `${base}-${n}`]);
      seen.set(base, n + 1);
    }
  });
  return list;
}

// ---------------------------------------------------------------------------
// Build
// ---------------------------------------------------------------------------

// Links to other built docs are written as placeholders first, because a
// heading's anchor depends on every heading above it on the page.
const PLACEHOLDER = /\u0000DOC:([^\u0000#]+)(?:#([^\u0000]*))?\u0000/g;

/**
 * Rewrite relative links and images in one doc:
 * - links to another built doc -> placeholder, resolved to a wiki anchor later
 * - other links -> blob URL at this commit; images -> raw URL at this commit
 */
function rewriteLinks(text: string, srcFile: string, built: Set<string>, repo: string, sha: string): string {
  return text.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (whole, bang: string, label: string, target: string) => {
    if (/^(https?:|mailto:|#)/.test(target)) return whole;
    const hash = target.indexOf("#");
    const file = hash === -1 ? target : target.slice(0, hash);
    const frag = hash === -1 ? "" : target.slice(hash + 1);
    let resolved = path.posix.normalize(path.posix.join(path.posix.dirname(srcFile), file));
    // A path that climbs above the repo root (e.g. ../../Docs/x) was written
    // relative to GitHub's /blob/<branch>/ URL; keep only the repo part.
    while (resolved.startsWith("../")) resolved = resolved.slice(3);
    if (bang) return `![${label}](https://github.com/${repo}/raw/${sha}/${resolved})`;
    if (built.has(resolved)) return `[${label}](\u0000DOC:${resolved}${frag ? "#" + frag : ""}\u0000)`;
    return `[${label}](https://github.com/${repo}/blob/${sha}/${resolved}${frag ? "#" + frag : ""})`;
  });
}

function readDoc(repoRoot: string, repoPath: string): string {
  const src = path.join(repoRoot, repoPath);
  if (!existsSync(src)) {
    console.error(`Missing ${src}; update the page config in ${import.meta.filename}`);
    process.exit(1);
  }
  return readFileSync(src, "utf8");
}

function build(repoRoot: string, wikiDir: string, repo: string, sha: string): void {
  const built = new Set(WIKI_PAGES.flatMap((p) => p.sections.flatMap((s) => s.parts.map((x) => `${p.dir}/${x.file}`))));

  // Pass 1: assemble each page, remembering the line of every heading we add.
  const pages = WIKI_PAGES.map((p) => {
    const lines = [...p.header(repo)];
    const marks: Array<[key: string, line: number]> = [];
    for (const section of p.sections) {
      lines.push("", `## ${section.title}`);
      const sectionKey = `section:${section.title}`;
      marks.push([sectionKey, lines.length - 1]);
      for (const part of section.parts) {
        const repoPath = `${p.dir}/${part.file}`;
        const text = readDoc(repoRoot, repoPath);
        if (part.num === undefined) {
          marks.push([`doc:${repoPath}`, lines.length - 1]); // the section heading
          lines.push("", ...rewriteLinks(demoteHeadings(text, 1), repoPath, built, repo, sha).split("\n"));
        } else {
          lines.push("", `### ${part.num ? part.num + " " : ""}${firstH1(text)}`);
          marks.push([`doc:${repoPath}`, lines.length - 1]);
          lines.push("", ...rewriteLinks(demoteHeadings(text, 2), repoPath, built, repo, sha).split("\n"));
        }
      }
      const target =
        section.parts.length === 1
          ? `blob/${sha}/${p.dir}/${section.parts[0].file}`
          : `tree/${sha}/${p.dir}/${path.posix.dirname(section.parts[section.parts.length - 1].file)}`;
      lines.push("", `_Source: [repo version at this commit](https://github.com/${repo}/${target})_`);
    }
    return { page: p, lines, marks };
  });

  // Pass 2: work out each heading's anchor, then resolve doc placeholders.
  const docAnchor = new Map<string, [page: string, anchor: string]>();
  const navAnchors = new Map<string, Array<[string, string]>>();
  for (const { page, lines, marks } of pages) {
    const byLine = new Map(headingAnchorList(lines.join("\n")));
    const sectionAnchors: Array<[string, string]> = [];
    for (const [key, line] of marks) {
      const a = byLine.get(line);
      if (a === undefined) throw new Error(`No heading at ${page.name}.md line ${line + 1}`);
      if (key.startsWith("doc:")) docAnchor.set(key.slice(4), [page.name, a]);
      else sectionAnchors.push([key.slice(8), a]);
    }
    navAnchors.set(page.name, sectionAnchors);
  }

  const out: Record<string, string[]> = {};
  for (const { page, lines } of pages) {
    const text = lines.join("\n").replace(PLACEHOLDER, (_m, repoPath: string, frag: string | undefined) => {
      const [targetPage, a] = docAnchor.get(repoPath)!;
      const hash = frag || a;
      return targetPage === page.name ? `#${hash}` : `./${targetPage}#${hash}`;
    });
    out[`${page.name}.md`] = text.split("\n");
  }

  const navList = (name: string, indent: string) =>
    navAnchors.get(name)!.map(([t, a]) => `${indent}- [${t}](./${name}#${a})`);

  out["Home.md"] = [
    "# Project Wiki",
    "",
    "## Design (jump to sections)",
    ...navList("Design", ""),
    "",
    "## Proposal (jump to sections)",
    ...navList("Proposal", ""),
  ];
  out["_Sidebar.md"] = ["- [[Home]]", "- [[Design]]", ...navList("Design", "  "), "- [[Proposal]]", ...navList("Proposal", "  ")];

  for (const filename of PAGES) {
    writeFileSync(path.join(wikiDir, filename), out[filename].join("\n").trimEnd() + "\n", "utf8");
  }
}

// ---------------------------------------------------------------------------
// Link check
// ---------------------------------------------------------------------------

function checkLinks(repoRoot: string, wikiDir: string, repo: string, sha: string): string[] {
  const anchorsOf = new Map<string, Set<string>>();
  for (const p of WIKI_PAGES) {
    const md = readFileSync(path.join(wikiDir, `${p.name}.md`), "utf8");
    anchorsOf.set(p.name, new Set(headingAnchorList(md).map(([, a]) => a)));
  }
  const wikiPages = new Set(
    readdirSync(wikiDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.slice(0, -3)),
  );
  const repoUrl = new RegExp(`^https://github\\.com/${repo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/(?:blob|tree|raw)/${sha}/`);
  const problems: string[] = [];

  for (const page of PAGES) {
    const self = page.slice(0, -3);
    const text = readFileSync(path.join(wikiDir, page), "utf8");
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      let ok: boolean;
      const local = /^\.\/([^#]+)#(.+)$/.exec(target);
      if (target.startsWith("#")) {
        ok = anchorsOf.get(self)?.has(target.slice(1)) ?? false;
      } else if (local && anchorsOf.has(local[1])) {
        ok = anchorsOf.get(local[1])!.has(local[2]);
      } else if (repoUrl.test(target)) {
        const repoPath = decodeURIComponent(target.replace(repoUrl, "").split("#")[0]);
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
