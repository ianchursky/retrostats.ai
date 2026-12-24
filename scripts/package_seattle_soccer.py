"""Package the Seattle University Soccer (M) plugin as an Agent Skills zip.

Every platform imports one skill per zip, so the plugin's two skills (init, update)
are merged into one SKILL.md. Two zips come out, because the platforms disagree on layout:
  <name>-v<version>.zip          skill folder at the zip root (Claude, ChatGPT, Gemini,
                                 GitHub Copilot, Copilot in PowerPoint/Excel, Copilot Studio)
  <name>-v<version>-copilot.zip  SKILL.md at the zip root (Microsoft Copilot Agent Builder, Cowork upload)

Run: python scripts/package_seattle_soccer.py
"""
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGIN = ROOT / "plugins" / "Seattle University Soccer (M)"
# shortcut: description is written here, not derived; claude.ai caps skill descriptions at 200 characters
DESCRIPTION = ("Answers questions about Seattle University men's soccer history, results, "
               "players and records from bundled sources, and records user corrections.")
# Files the instructions read, kept at the same relative paths inside the skill folder.
REFERENCES = ["assets/Seattle_University_Mens_Soccer_History_all.txt", "memory/UPDATES.md"]


def body(skill):
    """A SKILL.md without its frontmatter."""
    text = (PLUGIN / "skills" / skill / "SKILL.md").read_text(encoding="utf-8")
    return re.sub(r"\A---\n.*?\n---\n", "", text, flags=re.S).strip()


def build_skill(name):
    update = body("update").replace("# Seattle University men's soccer information additions, corrections, or updates",
                                    "## Additions, corrections and updates")
    update = update.replace("## Source workflow", "### Workflow").replace(
        "Upon using the /update skill add", "When the user asks to add, correct or update information, add")
    return f"---\nname: {name}\ndescription: {DESCRIPTION}\n---\n\n{body('init')}\n\n{update}\n"


def main():
    meta = json.loads((PLUGIN / "plugin.json").read_text(encoding="utf-8"))
    name, version = meta["name"], meta["version"]
    skill_md = build_skill(name)

    # The Agent Skills spec: lowercase letters, digits and hyphens, up to 64 characters.
    assert re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name) and len(name) <= 64, name
    assert len(DESCRIPTION) <= 200, len(DESCRIPTION)
    assert len(skill_md.encode("utf-8")) < 1_000_000  # Copilot's SKILL.md limit
    for ref in REFERENCES:
        assert (PLUGIN / ref).is_file(), ref

    for suffix, prefix in (("", f"{name}/"), ("-copilot", "")):
        out = PLUGIN.parent / f"{name}-v{version}{suffix}.zip"
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
            z.writestr(prefix + "SKILL.md", skill_md)
            for ref in REFERENCES:
                z.write(PLUGIN / ref, prefix + ref)
        with zipfile.ZipFile(out) as z:
            assert z.testzip() is None and prefix + "SKILL.md" in z.namelist(), out
        print(f"{out.relative_to(ROOT)}  ({out.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
