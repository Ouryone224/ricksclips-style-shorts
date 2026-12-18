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

## Install
1. Copy the `ricksclips-style-shorts` folder into your Claude skills folder:
   - Claude Code: `~/.claude/skills/` (Windows: `C:\Users\<you>\.claude\skills\`)
   - claude.ai: Settings > Capabilities > Skills > upload the zip
2. Install Node 18+, Python 3 and ffmpeg. Then:
   ```
   cd starter
   npm install
   npm run preview          # renders out/hook_half.mp4
   npm run collisions       # NO COLLISIONS
   pip install numpy opencv-python
   python ../checks/smooth_camera.py out/hook_half.mp4
   python ../checks/quieto.py out/hook_half.mp4
   ```
3. Tell Claude: "Use the ricksclips-style-shorts skill. My story is: ..."

## Read this before you start
The skill gives you the method, the numbers and the tools. It does NOT press a button and give you a finished short.
The quality comes from the loop: render, look at your frame next to the reference at the same size, run the checks,
tell Claude exactly what is wrong ("what are they doing that we aren't?"), fix, check again. Expect several rounds per shot.
Your first exercise is in SKILL.md: the starter hook passes two checks and fails the still-frame meter on purpose.

Nothing from Ricks Clips is included: no frames, characters or audio. You measure your own reference shorts (step 1).
Not affiliated with Ricks Clips. MIT licence.
