# retrostats.ai
Collecting old time stats and data from old media guides and newspaper articles to come up with all time lists for a sports program, company, or other organizations.

## What's in this repo

| Path | Contents |
|------|----------|
| `plugins/<Program>/` | One agent plugin per program (e.g. `Seattle University Soccer (M)`) |
| `plugins/<Program>/plugin.json` | Plugin manifest ([agent-plugins.org](https://agent-plugins.org) schema) |
| `plugins/<Program>/.codex-plugin/plugin.json` | Same manifest in Codex format |
| `plugins/<Program>/skills/<skill>/SKILL.md` | The research instructions the agent follows |
| `plugins/<Program>/assets/` | Source documents (`.docx` history files) and logo |
| `media/` | Compiled history PDF and screenshots |

## Installing a plugin

1. Clone the repo:
   ```
   git clone https://github.com/ianchursky/retrostats.ai.git
   ```
2. Add the plugin folder (e.g. `plugins/Seattle University Soccer (M)`) to your agent:
   - **Codex** – install it as a local plugin; Codex reads `.codex-plugin/plugin.json`.
   - **Other agents that support plugins** – point them at the folder; they read `plugin.json`.
   - **Skill only** – copy `skills/seattle-soccer-research/` into your agent's skills folder, e.g. `.claude/skills/` (Claude Code) or `.agents/skills/`.
3. Restart the agent so it picks up the new plugin or skill.

## Using it

Ask about the program in plain language. For example:

- "Summarize the 1985 Seattle University men's soccer season."
- "Who holds the Seattle U men's soccer single-season goals record?"
- "Compare Seattle U player stats across the 1990s."

The agent searches Retrostats.ai first, cross-checks against official sources (goseattleu.com, conference, NCAA), and cites each figure. If a source can't be reached it says so rather than guessing. The `.docx` files in `assets/` and the PDF in `media/` can be attached for offline lookups.

![Screenshot 1](media/screenshot1.png)
![Screenshot 2](media/screenshot2.png)
![Screenshot 3](media/screenshot3.png)

## Adding a new program

1. Copy `plugins/Seattle University Soccer (M)/` to `plugins/<Your Program>/`.
2. Update `name`, `description`, `keywords`, `displayName` and the prompts in **both** `plugin.json` and `.codex-plugin/plugin.json`.
3. Rename the skill folder and edit its `SKILL.md`: the frontmatter `name`/`description`, the program name, and the official source to cross-check against.
4. Replace the files in `assets/` with the new program's source documents and logo.
