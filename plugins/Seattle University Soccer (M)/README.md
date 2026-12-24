# Seattle University Soccer (M) — Retrostats.ai

This archive contains a research skill and reference material for Seattle University men's soccer. It is a portable source bundle, not a universal one-click agent import. Platform features and accepted package formats vary; use the instructions below to add the skill and sources to the AI platform you use.

## Contents

- `plugin.json` and `.codex-plugin/plugin.json`: plugin identity and interface metadata for compatible hosts.
- `skills/init/SKILL.md`: research instructions, source standards, and answer patterns.
- `skills/update/SKILL.md`: additions, removals, and corrections of data provided by users.
- `assets/Seattle_University_Mens_Soccer_History_all.txt`: bundled historical reference.
- `assets/20 Seattle University Mens Soccer Facts Slideshow (generated).pptx`: supplementary facts presentation.
- `assets/`: plugin images.
- `memory/UPDATES.md`: research corrections and updates.

## Use with an AI platform

1. Extract this ZIP.
2. In the platform's custom assistant, project, agent, or skill setup, copy the contents of `skills/init/SKILL.md` into its instruction field. Keep its source workflow and citation guidance intact.
3. Add `assets/Seattle_University_Mens_Soccer_History_all.txt` as a reference or knowledge file. Add the slideshow or `memory/UPDATES.md` if useful.
4. Save the assistant and ask a question about Seattle University men's soccer to confirm that its instructions and sources are available.

Some platforms support importing skill archives directly; others require creating an assistant and adding instructions and knowledge files manually. The manifests in this bundle are useful to compatible plugin hosts, but they do not make the ZIP natively importable everywhere. In particular, a platform's native agent deployment may require a separate manifest or solution package.

## Source and coverage notes

The bundled text file is the primary reference for the historical material it contains. Follow the skill's guidance to check official Seattle University, conference, or NCAA sources for current schedules, scores, rosters, and records not covered by the bundle. Cite sources and describe their season and competition scope.
