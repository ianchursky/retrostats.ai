"""Package the Seattle University Soccer (M) plugin as a Microsoft 365 app package for Microsoft Copilot.

Format: https://learn.microsoft.com/en-us/copilot/cowork/cowork-plugin-development
Run: python scripts/package_seattle_soccer_copilot.py   (needs Pillow for the icons)
"""
import io
import importlib
import json
import re
import uuid
import zipfile

try:
    Image = importlib.import_module("PIL.Image")
except ImportError as exc:
    raise SystemExit(
        "Pillow is required to package this app. Install it with: "
        "python -m pip install Pillow"
    ) from exc

from package_seattle_soccer import PLUGIN, REFERENCES, build_skill

SITE = "https://retrostats.ai"
# Copilot installs skills read-only, and the history file is too long to load in one go.
COPILOT_NOTES = """
## Working in Microsoft Copilot

- The history file is long. Search it for the season, player or record in question and read the matching sections, rather than loading it all at once.
- If `memory/UPDATES.md` can't be written, say so plainly and give the user the exact entry to add to it. Never claim that a correction was saved when it was not.
"""


def description(skill):
    text = (PLUGIN / "skills" / skill / "SKILL.md").read_text(encoding="utf-8")
    return re.search(r"^description: (.+)$", text, re.M)[1]


def png(image):
    out = io.BytesIO()
    image.save(out, "PNG")
    return out.getvalue()


def icons():
    logo = Image.open(PLUGIN / "assets" / "seattleu-soccer.png").convert("RGB")
    # Outline icon: Microsoft wants white on transparent, so keep only the white of the SU monogram.
    mark = logo.crop((100, 38, 292, 230)).split()[1].point(lambda g: 255 if g > 150 else 0)
    outline = Image.new("RGBA", (32, 32), (255, 255, 255, 0))
    outline.putalpha(mark.resize((32, 32), Image.LANCZOS))
    return png(logo.resize((192, 192), Image.LANCZOS)), png(outline)


def main():
    meta = json.loads((PLUGIN / "plugin.json").read_text(encoding="utf-8"))
    name, version = meta["name"], meta["version"]
    ui = meta["extensions"]["com.openai"]["interface"]
    triggers = f"{description('init')} {description('update')}"
    assert len(triggers) <= 1024, len(triggers)
    skill_md = re.sub(r"^description: .+$", lambda _: f"description: {triggers}", build_skill(name), count=1, flags=re.M)

    manifest = {
        "$schema": "https://developer.microsoft.com/json-schemas/teams/v1.28/MicrosoftTeams.schema.json",
        "manifestVersion": "1.28",
        "version": version,
        "id": str(uuid.uuid5(uuid.NAMESPACE_URL, f"{SITE}/{name}")),  # stable, so new versions update the same app
        "developer": {
            "name": meta["author"]["name"],
            "websiteUrl": SITE,
            # shortcut: the site has no privacy or terms page yet, replace both before a store or tenant-wide release
            "privacyUrl": SITE,
            "termsOfUseUrl": SITE,
        },
        "name": {"short": "Seattle U Men's Soccer", "full": ui["displayName"]},
        "description": {"short": ui["shortDescription"], "full": ui["longDescription"]},
        "icons": {"color": "color.png", "outline": "outline.png"},
        "accentColor": "#AA0000",
        "agentSkills": [{"folder": f"./skills/{name}"}],
    }

    color, outline = icons()
    out = PLUGIN / f"seattle-university-soccer-m-retrostats.ai-copilot v{version}.zip"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("manifest.json", json.dumps(manifest, indent=2))
        z.writestr("color.png", color)
        z.writestr("outline.png", outline)
        z.writestr(f"skills/{name}/SKILL.md", skill_md + COPILOT_NOTES)
        for ref in REFERENCES:
            # An empty companion file may be refused at upload, so an empty UPDATES.md gets a heading.
            data = (PLUGIN / ref).read_bytes() or b"# Updates\n\nNo updates recorded yet.\n"
            assert len(data) <= 5_000_000, ref  # Copilot's limit per companion file
            z.writestr(f"skills/{name}/{ref}", data)
    print(f"{out.name}  ({out.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
