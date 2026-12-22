# Hook · final · v1.3.0

The default Hook plays the first five seconds of the rum short. It starts at the captain's barrel, follows the pour over the rail, swings to the gunship and closes on the opposing crew. The comparison target is output frames 0–149 of `ron_final_1080.mp4`. Hook renders the 3D scene from local code and assets. The MP4 is only an audit input. Captions and sound are omitted.

## Timing, camera and staging

Start in `starter/src/opening/videos/piratas/PiratasShort.tsx`. The active list contains `TRAMO1` from `Piratas1.tsx`. Keep the voice map in `plan.ts` and `mapa_voz.json` even for silent renders. For output frame n, sample scene frame F = aEscena(n) without rounding. The sea and lighting clock is 3 + F/30 seconds. Use `camPI(F)` in `camara.ts`, then `montada` for the moving boat's position, target and up vector. Apply roll after lookAt, with near/far planes 0.05 and 2500. Sample values below precede the boat transform.

| Output | F | Camera xyz | Target xyz | Vertical FOV ° | Roll ° | Lens k |
|---:|---:|---|---|---:|---:|---:|
| 0 | 0 | 3.02, 2.57997, 1.78997 | 2, 2.32997, 1.87 | 99.99724 | 3.99724 | 0.35997 |
| 30 | 37.004 | 3.44752, 2.20120, 3.20648 | 2.07623, 1.88838, 2.29553 | 102.00509 | 1.09231 | 0.34000 |
| 60 | 73.152 | 3.64323, 1.54724, 4.11512 | 2.05718, 1.20335, 2.77610 | 91.56955 | −2.31615 | 0.28391 |
| 90 | 104.342 | −0.88064, 4.13748, −1.82703 | −20.31642, 5.62961, −17.09369 | 36.22610 | 0.10827 | 0.09183 |
| 120 | 134.337 | −72.32607, 10.73783, −59.09322 | −81.80592, 11.30686, −65.80712 | 70.32274 | 2 | 0.20000 |
| 149 | 165.276 | −79.73941, 11.42553, −65.01517 | −81.33598, 11.78477, −65.49786 | 99.98162 | 1.96325 | 0.26912 |

Use the same barrel transform for the mesh, both grips and the stream. The barrel is 0.75 m high. Tilt is 20° + 5° × gluglu(F), yaw is 0.04 × gluglu(F − 3) radians. The cycle lasts 30 scene frames. The swordsman reacts with his hands at his head, swords sheathed. Keep the original poses, `contactos.ts` and `objetos.ts` together.

## Light, colour and water

- Render 1080 × 1920 at 30 fps. Use Three.js 0.169.0, antialiasing, local clipping, sRGB output, Neutral tone mapping and exposure 1.0. The opening uses the daylight `atardecer` preset in `luces.ts`.
- Sun direction normalize(0.646, 0.62, −0.747), colour `#fff0d6`, intensity 3.5. Hemisphere `#dbe6fa` over `#f3dcbc` at 1.45. Preset shadow tint `#3a4e9a`, saturation parameter 0.14. Load `kloppenheim_06_puresky_2k.hdr`, clamp channels to 3 before PMREM, environment 0.3, background 1, blur 0.
- Directional shadow map 4096² PCF, radius 1.6, blurSamples 8, bias −0.00015 and normalBias 0.02. Fit the orthographic box each frame with `ajustar(cam, 26, 14)`, near 80 and far 330. The directional light casts the shadows.
- The sloop uses the closest four lantern point lights. With s = lantern scale and i = index, flicker K = (1 − extinction) × (0.92 + 0.08 sin(13t + 2.1i) sin(7.3t + i)). Use `#ffa64a`, intensity 2.2sK, range 5.2s, decay 2. Each sloop lantern has a `#ffa850` halo at 0.275K and a `#ff9a3a` additive pool of width 3.4s at 0.075K opacity. The gunship uses emissive fixtures and halos. The short has no per-lantern shadow maps.
- Sky `#3a8ee4` to `#ffe4c2`, paint 1, halo 0.9. Scene fog `#cfe3f2` from 140 to 1700. Sea near/far `#0a93ac` / `#22bcc6`, crest `#5fe6e0`, sky `#3aa4e4`, horizon `#a6e6ea`, foam white, stroke 1, glint 0.7, warmth 0.12. Sea haze `#c4e6ee` from 320 to 2200.
- For k > 0.002, centre the UV, scale x by width/height, multiply by (1 + k r²)/(1 + 0.32k), then undo aspect scaling and restore the centre. The final vignette is an 80% × 70% ellipse centred at 50%, 48%, transparent through 62%, ending at rgba(16,18,22,0.15).

## Puppet paint and turning

The production entry point imports `kit/muneco3/construir.ts` and `kit/muneco3/pintura.ts`. One head diameter D is 0.5 m. Torso length is 1.28D. Head and torso ink parameters are 0.055D and 0.045D. The head card faces the lens. The torso has circular cross sections. For the captain, `bodyTurn` from 0 to 1 subtracts 1.4 × bodyTurn / (2π) from cloth U. It leaves the mesh and ink outline in place. Zero reproduces the film.

Use `#FFAC72` key and `#E9B9A2` ambient. Quantize the normalized local light vector in steps of 0.05 and renormalize. Ground contact uses `#2e140b`, strength 0.72, length 1. Skin base is `#FFF3E3`. Skin shadow RGB multipliers are (0.82, 0.78, 0.94), shine 0.012, rim 0, paint 0.3. For mapped clothing use (0.64, 0.56, 0.76), shine 0.06, rim 0.14, paint 0.6. For n = dot(normal, light), shadow uses smoothstep(0.35, −0.7, n), key mix uses smoothstep(−0.15, 0.55, n), and the Fresnel exponent is 3.

Select `look=v1` or use `--props=v1.json` for the original 120-frame tutorial. Its camera, lights, art and Blender export remain separate.

## Reproduce the comparison

Run from the starter with Node, ffmpeg and Python with NumPy and OpenCV. Provide the original MP4 at the indicated input path.

```sh
npm ci
npm run collisions
npm run collisions -- v1
npx remotion still Hook --frame=60
npm run render -- --concurrency=2 --timeout=90000
mkdir out/rendered out/real
ffmpeg -i out/hook.mp4 -frames:v 150 -start_number 0 out/rendered/%03d.png
ffmpeg -i ron_final_1080.mp4 -frames:v 150 -start_number 0 out/real/%03d.png
python ../checks/compare.py out/rendered out/real out
python ../checks/still_frame.py out/hook.mp4
python ../checks/smooth_camera.py out/hook.mp4
```

Compare decoded 1080 × 1920 video frames at matching indices, including the original captions. No crops, masks, timing adjustments or colour corrections. SSIM uses 270 × 480 greyscale, 11 × 11 Gaussian windows with σ = 1.5, constants (0.01 × 255)² and (0.03 × 255)², valid centres. For colour, area-resize to 180 × 320 and convert to OpenCV 8-bit Lab. L50 and L05 are median and fifth percentile lightness scaled to 0–100. C90 is the 90th percentile of chroma measured from (128,128). Warm share measures the lower half with HSV hue below 60° or above 345°, saturation > 0.25 and value > 0.15. Wood hue averages lower-half pixels with hue < 50°, saturation > 0.25 and value between 0.25 and 0.85. It is a proxy that includes other brown surfaces. Error is 100 × |Hook − real| / real for each metric.

## Recorded acceptance

Hook / real for each metric. The sheet uses 540 × 960 per image. The CSV contains all 150 comparisons.

| Frame | L50 | C90 | L05 | Warm % | Wood ° | SSIM |
|---:|---:|---:|---:|---:|---:|---:|
| 000 | 61.176 / 61.176 | 68.942 / 68.942 | 13.333 / 13.333 | 85.538 / 84.840 | 27.523 / 27.531 | 0.992198 |
| 030 | 54.510 / 54.902 | 53.038 / 53.151 | 18.039 / 18.039 | 62.434 / 61.458 | 25.697 / 25.696 | 0.988105 |
| 060 | 54.902 / 54.510 | 53.151 / 53.339 | 18.824 / 18.824 | 30.045 / 30.045 | 27.798 / 27.866 | 0.974193 |
| 090 | 60.392 / 60.000 | 45.177 / 45.177 | 11.373 / 11.373 | 16.663 / 16.698 | 34.950 / 35.046 | 0.981535 |
| 120 | 41.961 / 42.353 | 55.109 / 55.109 | 7.451 / 7.451 | 44.135 / 44.153 | 40.022 / 40.109 | 0.980327 |
| 149 | 47.843 / 47.843 | 63.569 / 63.348 | 10.196 / 10.196 | 56.958 / 56.479 | 33.630 / 33.693 | 0.98999 |

The decoded Hook passes 150/150 pairs. Mean SSIM 0.98489, minimum 0.97142 at f039. Maximum relative errors across all frames were 2.062% L50, 1.868% C90, 5.000% L05, 4.368% warm share and 1.058% wood hue. The six pictured pairs peaked at 0.926%, 0.352%, 0.000%, 1.588% and 0.273% respectively. The gates are SSIM ≥ 0.80 and relative errors ≤ 8%.

The clean install and both collision runs passed. The independent f060 still rendered and scored 0.96823 SSIM. The still-frame meter reported zero failures. The unchanged smooth-camera check **failed on both videos**. Hook had 7 sudden zoom flags and 3 moves with multiple peaks. The original had 18 flags and 3 such moves. Both had zero shakes. Keep the film's camera path for this preset.

The silent render omits the original caption overlay. Small differences remain in foam, spray and compression. The scores above apply to the delivered full-range H.264 render. A separate lossless PNG render compared directly to the decoded source had minimum SSIM 0.97258, but 16 frames exceeded 8% relative shadow error, peaking at 9.524%.
