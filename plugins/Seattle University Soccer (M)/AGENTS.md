# Repository Guidelines

## Project Structure

This repository packages a Seattle University men’s soccer research plugin. `plugin.json` defines its identity and interface metadata. `skills/init/SKILL.md` contains the research workflow and answer standards. `assets/Seattle_University_Mens_Soccer_History_all.txt` is the bundled historical reference; the `assets/` directory also holds the generated facts slideshow and plugin images. `memory/UPDATES.md` stores source corrections for future sessions. There is no separate application source or test directory.

## Development and Validation

No build, lint, or test command is configured in this repository. For a metadata edit, validate JSON with:

```powershell
python -m json.tool plugin.json > $null
```

Review changes with `git diff --check` and `git diff`. Before changing bundled research content, compare claims with the cited primary sources and preserve distinctions between regular season, conference tournament, NCAA tournament, exhibitions, and career totals.

## Content and Style

Use clear Markdown headings, short paragraphs, and actionable numbered steps in skill instructions. Keep the plugin specifically focused on Seattle University men’s soccer; do not conflate Seattle U with the University of Washington or Seattle Pacific. Cite historical claims to the bundled text file and changing or current claims to official athletics, conference, or NCAA pages. State a source’s season and scope, and make discrepancies or incomplete coverage explicit. Never invent a statistic, URL, or data endpoint.

Keep asset filenames descriptive and consistent with existing names. Make generated materials traceable to their source facts. When a user supplies a correction, record it in `memory/UPDATES.md` and update any affected instructions or assets.

## Commits and Pull Requests

Recent commits use concise, sentence-style descriptions (for example, “Consolidating media guides into one plain text document”); no strict prefix convention is configured. Describe the user-facing content or packaging change. Pull requests should summarize the change, identify affected plugin metadata, skill instructions, or research assets, and include source references for factual updates. Mention any validation performed; add screenshots only when a visual asset or layout changed.

## Scope and Safety

Limit changes to files needed for the plugin. Do not overwrite source research files with generated output. Avoid adding dependencies or build tooling unless the change requires them and documents how to use them.
