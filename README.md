# Ricks Clips style shorts - free Claude skill

The workflow from the video "How to Make Viral Ricks Clips Shorts With Claude Code", as a Claude skill.
2D card characters in a lit 3D world, made 100 % with code (Remotion + three.js), with the prompts,
the measured numbers and the three checks that catch Claude's mistakes before you see them.

## What you get
- `SKILL.md` - the 8-step method Claude follows (measure, one sheet, world once, characters, acting and camera, checks, sound and colour, gate).
- `PROMPTS.md` - every prompt from the video plus the correction prompts, ready to paste.
- `reference/STYLE_NUMBERS.md` - measured targets: colour, light, framing, acting timing, camera.
- `reference/GATE.md` - the 27-row quality gate every shot must pass before you look at it.
- `templates/` - one sheet per short, the numbered notes list, the gag direction sheet.
- `starter/` - a working Remotion + three.js project: card puppet with cylinder-wrapped clothes and light-following face shadow, a palace hall built from functions with real lamp lights, timing helpers, a 4-second hook.
- `checks/quieto.py` - still-frame meter. `checks/smooth_camera.py` - smooth-camera test. `starter/checks/collisions.ts` - collision check on every frame.
- `blender/` - the Blender (pro) route: the same shot rebuilt and rendered in Cycles, headless.

## Install
The skill lives in `plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/`.

**Option A - as a plugin (2 commands).** In a terminal with Claude Code installed:
```
claude plugin marketplace add WinkLore/ricksclips-style-shorts
claude plugin install ricksclips-style-shorts@winklore
```
(Inside a Claude Code session you can type the same thing as `/plugin marketplace add ...` and `/plugin install ...`.
In the Claude desktop app: Code tab, click + next to the prompt box, then Add plugins.)
Claude shows what the plugin will install before you accept. The files are copied to
`~/.claude/plugins/cache/winklore/ricksclips-style-shorts/` (Windows: `C:\Users\<you>\.claude\plugins\cache\...`).

**Option B - by hand.** Download the ZIP (green Code button), then copy the folder
`plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts` into `~/.claude/skills/`
(Windows: `C:\Users\<you>\.claude\skills\`). Claude picks it up without a restart; type `/` to check.

**Then the starter.** Copy the skill's `starter` folder to where you keep your projects (do not edit it inside the plugin cache).
Install Node 18+, Python 3 and ffmpeg, then in that folder:
```
npm install
npm run preview          # renders out/hook_half.mp4
npm run collisions       # NO COLLISIONS
pip install numpy opencv-python
python <skill folder>/checks/smooth_camera.py out/hook_half.mp4
python <skill folder>/checks/quieto.py out/hook_half.mp4
```
Then tell Claude: "Use the ricksclips-style-shorts skill. My story is: ..."

## Blender (pro) route
Same direction file, but Claude builds the shot in Blender. You never touch Blender. It runs in the background.
```
cd starter && npm run export-direction        # bakes direction.ts to blender/direction.json
blender -b -P blender/build_shot.py -- --frames 1-120 --res 540x960 --out out/blender/
```
Cycles on the GPU (20 spp, OIDN denoise): real bounced light, soft shadows, a polished floor that reflects the lamps.
About 0.6-0.9 s/frame at 540x960 and 2-2.5 s/frame at 1080x1920 on an RTX 3060 Ti. Needs Blender 5.0+.
See `blender/README.md`.

## Read this before you start
The skill gives you the method, the numbers and the tools. It does NOT press a button and give you a finished short.
The quality comes from the loop: render, look at your frame next to the reference at the same size, run the checks,
tell Claude exactly what is wrong ("what are they doing that we aren't?"), fix, check again. Expect several rounds per shot.
Your first exercise is in SKILL.md: the starter hook passes two checks and fails the still-frame meter on purpose.

Nothing from Ricks Clips is included: no frames, characters or audio. You measure your own reference shorts (step 1).
Not affiliated with Ricks Clips. MIT licence.
