# For Codex / ChatGPT (GPT-6.3 Astra)

This folder is the "ricksclips-style-shorts" skill. When the user says "use the ricksclips-style-shorts skill" (or just "use the skill"):

1. Read `plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/SKILL.md` and follow its 8 steps in order.
2. Prompts are in `PROMPTS.md`, targets in `reference/STYLE_NUMBERS.md`, the quality gate in `reference/GATE.md`, all inside that same skill folder.
3. Start from the working project in `starter/` (Remotion + three.js). Run the three checks before showing any shot.
4. If Node 18+, Python 3 or FFmpeg is missing, tell the user in plain words and offer to install it.
