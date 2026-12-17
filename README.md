# retrostats.ai
Custom agent skills plugins (formerly known as custom GPTs) to provide information and answer all questions about your about your company, school, church, club, program, or any other organization that matters to you both current and past...

## Example: Seattle University Soccer (M)

An agent skills plugin for researching Seattle University men's soccer history, seasons, results, players, and records. It includes historical source documents and follows a source order that checks those documents before consulting official public sources online.

### Install in ChatGPT

An eligible ChatGPT workspace owner or administrator can upload the ZIP in your ChatGPT application on the web from **Admin console → Plugins → Add → Upload plugin** when that option is available. Uploading does not automatically make the plugin available to every workspace member; the administrator controls access. This package has no connected apps or MCP server, so it does not require external account authorization.

See OpenAI's current [plugin ZIP upload instructions](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) for eligibility and workspace details.

### Package Contents

- `plugin.json`: portable plugin metadata
- `skills/init/SKILL.md`: initializes workflow
- `assets/Seattle_University_Mens_Soccer_all.txt`: bundled historical sources from media guides in text format
- `assets/seattleu-soccer.png`: plugin icon
