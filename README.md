# [retrostats.ai](https://retrostats.ai)
Custom agent skills plugins (formerly known as custom GPTs) to provide information and answer all questions -- both current and past -- about your company, school, church, club, program, or any other organization that matters to you! You can also generate new lists, charts, graphs, spreadsheets, slideshows, or anything else involving fun facts or any other type of interesting and/or relevant information. Developed as part of a division of [cornerkick.io](https://cornerkick.io)

## Example: Seattle University Soccer (M)

An agent skills plugin for researching Seattle University men's soccer history, seasons, results, players, and records. It includes historical source documents and follows a source order that checks those documents before consulting official public sources online.

### Download

Download the .zip package of the plugin below. Note that there is a different package for Microsoft Copilot as Copilot requires different file and folder structure and naming so choose that one if you are using Copilot. For all other AI platforms (ChatGPT, Claude, Gemini, Grok, etc.) use the generic one. 

&#8675; [v.0.1.7](https://github.com/ianchursky/retrostats.ai/tree/main/plugins/packages)

### Install

1. After downloading the package above you can use this as a starting point for your own retrostats.ai style plugin and customize the `plugin.json` files as well as changing the instructions in the SKILL.md file to reference your own documents. Codex (OpenAI/ChatGPT) reads `.codex-plugin/plugin.json`; other plugin agents read `plugin.json`. Alteratively, you can download the latest versions of the plugin (currently v.0.1.7) [HERE](https://github.com/ianchursky/retrostats.ai/tree/main/plugins/packages). There is one for Microsoft Copilot and one for all other platforms.
2. An eligible workspace owner or administrator can upload a ZIP archive of the plugin in your platform by finding the plugins section... something like **Platform application (console or web) → Plugins → Add → Upload** when that option is available. Uploading does not automatically make the plugin available to every workspace member; the administrator controls access. This package has no connected apps or MCP server, so it does not require external account authorization.

### Usage

Start a new chat under the plugin and run the `/init` skill to read your archives and get ready to issue your first questions and/or instructions. For more information see the [retrostats.ai usage guide](https://retrostats.ai/guide)
