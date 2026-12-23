# Docs du fork — planche de référence, storyboard, méthode

Ajouts propres à ce fork (`Ouryone224/ricksclips-style-shorts`) ; le reste du dépôt est le skill d'origine (`WinkLore/ricksclips-style-shorts`, MIT).

| Dossier | Contenu |
|---|---|
| [`moodboard/`](moodboard/) | **Planche de référence** « Le style en un coup d'œil » : `planche-reference-ricksclips.jpg` (1600 × 2824) + le script qui la génère, `make-moodboard.cjs`. |
| [`storyboard/`](storyboard/) | **One sheet remplie** pour le short ~60 s « Bienvenue chez AMESE ! » (`ONE_SHEET.md`, 12 plans) et la liste de notes (`NOTES.md`). |
| [`methode/`](methode/) | **Les 14 étapes de la vidéo YouTube** « How to Make Animated Shorts With GPT-6.3 Astra (Free Skill) » : `etapes-video-youtube.md`, la planche `planche-14-etapes.jpg` et les images extraites (`frames/`). |

## 1 · La planche de référence (`moodboard/`)

![Planche de référence](moodboard/planche-reference-ricksclips.jpg)

Construite **uniquement avec les visuels du dépôt** :

- **Personnages** — les 6 expressions + les vêtements (cylindre) du capitaine et du moussaillon : `starter/assets/cast/*.png`.
- **Le monde 3D** — still Remotion du look `v1` (`starter/out/moodboard-v1-f60.png`, image 60) + la carte « Recette du look final » (chiffres de `reference/FINAL_LOOK.md` : tone mapping neutre, soleil `#FFF0D6`, ombres `#3A4E9A`, ciel, mer, lanternes `#FFA64A`, peau `#FFF3E3`).
- **Ciel et matières** — `starter/assets/sky_pano.jpg`, l'en-tête HDR `kloppenheim_06_puresky_2k.hdr` et 9 extraits couleur 1k de `starter/assets/piratas/tex/` (Poly Haven CC0).
- **Lumière et couleurs** — palette de repères + les cibles mesurées de `reference/STYLE_NUMBERS.md` (L50 ≥ 52, chroma p90 ≥ 52, b* ≈ +16, ombres violet-indigo, saturation 0,65 / 0,38, 2–5 % de reflets).
- **Rythme et caméra** — les temps mesurés en images à 30 i/s (action toutes ~17 i, réactions +6–9 i, cloche de 22–74 i, jamais de shake).

**Regénérer la planche** (nécessite `npm ci` dans `starter/` pour `@napi-rs/canvas`) :

```sh
# 1) le still du look v1 (depuis starter/, apres `npm ci`)
cd plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/starter
npx remotion still src/index.ts Hook out/moodboard-v1-f60.png --frame=60 --props=v1.json --timeout=180000
# 2) la planche (depuis la racine du depot)
cd ../../../..
node docs/moodboard/make-moodboard.cjs
```

> ℹ️ Le still du look « final » (Hook par défaut, scène 3D lourde) n'a pas pu être rendu sur le PC cible (8 Go de RAM : attente de rendu expirée). La carte « Recette du look final » reprend ses chiffres à défaut. Le dossier « 12 images de référence » de la vidéo YouTube **n'est pas fourni** dans le skill (voir la description de la vidéo).

## 2 · Le storyboard (`storyboard/ONE_SHEET.md`)

Proposition de short **~60 s** en style Ricks Clips, voix off française, 12 plans, ~120 mots :

> **Bienvenue chez AMESE !** — Zack, nouveau venu à la journée d'intégration AMESE, doit survivre au discours, au gâteau et au DJ pour entrer dans la photo de famille — mais le président finit toujours couvert de crème.

Le tableau suit le modèle `templates/ONE_SHEET.md` : mots (de – à), lieu, ce qu'on voit, **le mot sur lequel le gag tombe**, la caméra (une cloche par mouvement) et les réactions chiffrées en images (30 i/s). Les timings restent ancrés sur les mots : quand la voix définitive est générée, `words.json` donne le début et la fin de chaque mot et les gags suivent. L'histoire, les noms et le lieu sont une proposition : remplacez-les librement, la méthode ne change pas.

## 3 · Les 14 étapes de la vidéo YouTube (`methode/`)

![Les 14 étapes de la vidéo](methode/planche-14-etapes.jpg)

Vidéo source : [How to Make Animated Shorts With GPT-6.3 Astra (Free Skill)](https://youtu.be/kBZg7Qo2roo) — WinkLore, 9 min 39 s. Une image extraite par chapitre (usage pédagogique) dans [`methode/frames/`](methode/frames/), le détail et les chiffres de la vidéo dans [`methode/etapes-video-youtube.md`](methode/etapes-video-youtube.md).

| Temps | Chapitre | Ce qu'on retient |
|---:|---|---|
| 0:00 | GPT-6.3 Astra vs Claude: the same pirate shot | Le même shot pirate : original vs Astra, 100 % code |
| 0:39 | Setup in 3 easy steps | ChatGPT Plus, ZIP du dépôt, dossier ouvert dans Codex, modèle GPT-6.3 Astra |
| 1:11 | What's inside the free skill | Prompts, monde pirate complet, chiffres du style, 3 contrôles, modèles |
| 1:26 | The step most people skip | Mesurer les références (images complètes, chiffres) et juger chaque image à côté |
| 2:16 | Astra's first try, raw | 1er essai : 13 min, ~109 k tokens, contrôles OK mais « look jeu mobile » |
| 3:03 | One sheet: every gag lands on a word | Tableau des plans, gags sur les mots, script calé sur la voix, notes numérotées |
| 3:45 | The real test: a brand-new shot | Plan inédit : 15 min, ~180 k tokens, 7 s / 210 images, 3 contrôles passés |
| 4:30 | The folder: 12 frames of the look | Relighting « heure bleue » depuis 12 images : 23 min, ~730 k tokens |
| 5:44 | Puppets and acting | Tête face caméra, vêtements sur cylindre, direction de chaque gag |
| 6:16 | The three checks (and what it caught) | Figé ? caméra ? collisions ? + corrections, son, sous-titres, porte qualité |
| 7:14 | Is GPT-6.3 Astra better than Claude? | 67 tests : Astra 46, Claude 14, 7 ex æquo |
| 7:49 | What one hour of ChatGPT Plus really buys | ~1 h par fenêtre, ~4 h d'attente ; chiffres réels des runs |
| 8:49 | Can you make money with these shorts? | 7,02 M de vues Shorts en 90 jours, ~3 200 abonnés ; histoires originales |
| 9:07 | Next: a whole 60-second short with Astra | Prochaine vidéo : un short complet de 60 s en une fenêtre |
