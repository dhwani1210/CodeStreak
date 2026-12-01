#!/usr/bin/env python3
"""Build the wiki Design page, Home page and sidebar from Docs/design/*.md.

Usage: build_wiki.py <repo_root> <wiki_dir> <owner/repo> <commit_sha>

The Design page has one `##` section per design doc, so Home and the sidebar
can jump to them with anchors (see the Lab 5 addendum, sections B and C).
After building, every link in the generated pages is checked; the script exits
non-zero if any anchor, wiki page or repo file it points to doesn't exist.
"""
import posixpath
import re
import sys
from pathlib import Path
from urllib.parse import unquote

# (file in Docs/design/, wiki section heading). Order = order on the Design page.
SECTIONS = [
    ("user-stories.md", "User Stories & Acceptance"),
    ("architecture.md", "Architecture & Components"),
    ("Data-content.md", "Data & Content"),
    ("risks-constraints.md", "Risks & Constraints"),
]
DOCS_DIR = "Docs/design"


def anchor(heading: str) -> str:
    """Approximate GitHub's heading anchors: lowercase, drop punctuation, spaces -> '-'."""
    text = re.sub(r"[^\w\- ]", "", heading.strip().lower())
    return text.replace(" ", "-")


def rewrite_links(text: str, repo: str, sha: str) -> str:
    """Point relative links at wiki anchors (other design docs) or full repo URLs."""
    by_file = {name: anchor(title) for name, title in SECTIONS}

    def fix(match: re.Match) -> str:
        label, target = match.group(1), match.group(2)
        if re.match(r"^(https?:|mailto:|#)", target):
            return match.group(0)
        path, _, frag = target.partition("#")
        if path in by_file:
            # Link to another design doc -> its section on the Design page, or to
            # the heading it named (same text, so same anchor; checked later).
            return f"[{label}](#{frag or by_file[path]})"
        resolved = posixpath.normpath(posixpath.join(DOCS_DIR, path))
        # A path that climbs above the repo root (e.g. ../../Docs/x) was written
        # relative to GitHub's /blob/<branch>/ URL; keep only the repo part.
        while resolved.startswith("../"):
            resolved = resolved[3:]
        url = f"https://github.com/{repo}/blob/{sha}/{resolved}"
        return f"[{label}]({url}{'#' + frag if frag else ''})"

    return re.sub(r"(?<!!)\[([^\]]+)\]\(([^)\s]+)\)", fix, text)


def demote_headings(text: str) -> str:
    """Drop the doc's own H1 and push every other heading down one level."""
    out, in_fence, dropped_h1 = [], False, False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
        elif not in_fence and re.match(r"^#{1,5} ", line):
            if line.startswith("# ") and not dropped_h1:
                dropped_h1 = True
                continue
            line = "#" + line
        out.append(line)
    return "\n".join(out).strip()


def heading_anchors(markdown: str) -> set:
    """All anchors GitHub would give the headings, with -1, -2... for repeats."""
    seen, anchors, in_fence = {}, set(), False
    for line in markdown.splitlines():
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            continue
        m = None if in_fence else re.match(r"^#{1,6} (.+)$", line)
        if m:
            base = anchor(m.group(1))
            n = seen.get(base, 0)
            anchors.add(base if n == 0 else f"{base}-{n}")
            seen[base] = n + 1
    return anchors


def check_links(repo_root: Path, wiki_dir: Path, repo: str, sha: str) -> list:
    """Return a list of broken links in the generated pages."""
    design = (wiki_dir / "Design.md").read_text(encoding="utf-8")
    anchors = heading_anchors(design)
    wiki_pages = {p.stem for p in wiki_dir.glob("*.md")}
    blob = f"https://github.com/{repo}/blob/{sha}/"
    problems = []
    for page in ("Design.md", "Home.md", "_Sidebar.md"):
        text = (wiki_dir / page).read_text(encoding="utf-8")
        for target in re.findall(r"\]\(([^)\s]+)\)", text):
            if target.startswith("#"):
                ok = page == "Design.md" and target[1:] in anchors
            elif target.startswith("./Design#"):
                ok = target.split("#", 1)[1] in anchors
            elif target.startswith(blob):
                path = unquote(target[len(blob):].split("#")[0])
                ok = (repo_root / path).exists()
            elif re.match(r"^(https?:|mailto:)", target):
                ok = True  # external; not checked
            else:
                ok = target.removeprefix("./").split("#")[0] in wiki_pages
            if not ok:
                problems.append(f"{page}: {target}")
        for target in re.findall(r"\[\[([^\]|]+)\]\]", text):
            if target.replace(" ", "-") not in wiki_pages:
                problems.append(f"{page}: [[{target}]]")
    return problems


def build(repo_root: Path, wiki_dir: Path, repo: str, sha: str) -> None:
    design = ["# Design", "",
              "_Generated from [`Docs/design/`](https://github.com/{0}/tree/main/Docs/design) "
              "by the wiki sync workflow. Edit the files in the repo, not this page._".format(repo)]
    nav = []
    for name, title in SECTIONS:
        src = repo_root / DOCS_DIR / name
        if not src.exists():
            sys.exit(f"Missing {src}; update SECTIONS in {__file__}")
        body = rewrite_links(demote_headings(src.read_text(encoding="utf-8")), repo, sha)
        permalink = f"https://github.com/{repo}/blob/{sha}/{DOCS_DIR}/{name}"
        design += ["", f"## {title}", "", body, "",
                   f"_Source: [repo version at this commit]({permalink})_"]
        nav.append((title, f"./Design#{anchor(title)}"))

    home = ["# Project Wiki", "", "## Design (jump to sections)"]
    home += [f"- [{t}]({link})" for t, link in nav]
    home += ["", "## Proposal", "- [Proposal](Proposal) (placeholder for Week 6)"]

    sidebar = ["- [[Home]]", "- [[Design]]"]
    sidebar += [f"  - [{t}]({link})" for t, link in nav]
    sidebar += ["- [[Proposal]]"]

    for filename, lines in (("Design.md", design), ("Home.md", home), ("_Sidebar.md", sidebar)):
        (wiki_dir / filename).write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 5:
        sys.exit(__doc__)
    root, wiki, repo_name, commit = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], sys.argv[4]
    build(root, wiki, repo_name, commit)
    broken = check_links(root, wiki, repo_name, commit)
    if broken:
        print("Broken links:\n  " + "\n  ".join(broken))
        sys.exit(1)
    print("All wiki links resolve.")
