# Les 14 étapes de la vidéo YouTube, image par image

**Vidéo :** [How to Make Animated Shorts With GPT-6.3 Astra (Free Skill)](https://youtu.be/kBZg7Qo2roo) — chaîne **WinkLore**, 9 min 39 s, 1280 × 720, 30 i/s.
**Sujet :** construire un short animé vertical (1080 × 1920, ~60 s, 100 % code avec Remotion + three.js) grâce au skill gratuit `ricksclips-style-shorts` (ce dépôt), piloté par GPT-6.3 Astra dans l'application ChatGPT / Codex — et ce que coûte vraiment une fenêtre d'utilisation.

**Images :** extraites de la vidéo à titre pédagogique (une par chapitre, plus quelques variantes) dans [`frames/`](frames/).
**Résumé :** établi à partir des sous-titres automatiques anglais de YouTube (traduits et condensés ici), pas d'une transcription officielle.
**À lire avec :** [`SKILL.md`](../../plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/SKILL.md) (la méthode en 8 étapes), [`PROMPTS.md`](../../plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/PROMPTS.md) (les prompts exacts), [`STYLE_NUMBERS.md`](../../plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/reference/STYLE_NUMBERS.md) (les chiffres cibles) et [`GATE.md`](../../plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/reference/GATE.md) (la porte qualité).

![Planche des 14 étapes de la vidéo](planche-14-etapes.jpg)

> ⚠️ **Les « 12 images de référence » dont parle la vidéo (4:30) ne sont pas dans le dépôt.** La description YouTube le dit : *« The 12 reference frames are not part of the skill. »* Elles servent à étudier une ambiance, sans jamais être recopiées ni montrées. Notre propre planche de référence (personnages, décor, matières, chiffres) est dans [`docs/moodboard/`](../moodboard/planche-reference-ricksclips.jpg).

## Tableau de bord

| # | Temps | Chapitre (EN) | Étape du skill | Ce qu'on retient |
|---:|---|---|---|---|
| 1 | 0:00 | GPT-6.3 Astra vs Claude: the same pirate shot | — | Le même shot à gauche (original) et à droite (Astra) : tout est code, pas de générateur vidéo |
| 2 | 0:39 | Setup in 3 easy steps | Installation | ChatGPT Plus + app Windows, télécharger le ZIP du dépôt, ouvrir le dossier dans Codex et choisir GPT-6.3 Astra |
| 3 | 1:11 | What's inside the free skill | — | Prompts, projet de départ (monde pirate), chiffres du style, 3 contrôles, modèles de storyboard |
| 4 | 1:26 | The step most people skip | 1. Mesurer les références | Fournir des images, mesurer lumière / couleur / ombres, juger chaque image à côté de la référence |
| 5 | 2:16 | Astra's first try, raw | 3 et 6. Monde + contrôles | 1er essai : 13 min, ~109 k tokens, contrôles OK… mais « on dirait un jeu mobile » |
| 6 | 3:03 | One sheet: every gag lands on a word | 2. One sheet | Un tableau : chaque plan, ce qu'on voit, le mot sur lequel le gag tombe |
| 7 | 3:45 | The real test: a brand-new shot | 5. Direction + acting | Plan inédit : 15 min, ~180 k tokens, 7 s / 210 images, 3 contrôles passés |
| 8 | 4:30 | The folder: 12 frames of the look | 1 et 7. Look + couleur | 12 images de crépuscule → relighting « heure bleue » en 23 min (~730 k tokens) |
| 9 | 5:44 | Puppets and acting | 4 et 5. Marionnettes + direction | Tête face caméra, vêtements sur cylindre, direction gag par gag, réactions chiffrées |
| 10 | 6:16 | The three checks (and what it caught) | 6, 7 et 8. Contrôles, son, gate | Ça gèle ? Ça tremble ? Ça traverse ? + sons, musique, sous-titres, porte qualité |
| 11 | 7:14 | Is GPT-6.3 Astra better than Claude? | — | 67 tests : Astra 46, Claude 14, 7 ex æquo — Astra en 3D/lumière, Claude en histoire/script |
| 12 | 7:49 | What one hour of ChatGPT Plus really buys | — | ~1 h d'Astra par fenêtre (800 k à 1 M+ tokens), puis ~4 h d'attente ; chiffres réels |
| 13 | 8:49 | Can you make money with these shorts? | — | 7,02 M de vues Shorts en 90 jours, ~3 200 abonnés ; YouTube paie les histoires originales |
| 14 | 9:07 | Next: a whole 60-second short with Astra | — | Prochaine vidéo : un short entier de 60 s en une fenêtre Plus |

---

## 1 · 0:00 — Le même shot : Claude vs GPT-6.3 Astra

![Shot pirate : original vs GPT-6.3 Astra](frames/01-shot-pirate-claude-vs-astra.jpg)

- À gauche le short original de WinkLore (« CLAUDE our original »), à droite le même plan refait par **GPT-6.3 Astra** à partir du code du skill et d'un dossier de 12 images d'ambiance.
- « Astra started from our code, plus one folder, 12 frames of the look I wanted. »
- **Aucun générateur vidéo** : chaque image est du code (Remotion + three.js).
- Le bémol annoncé tout de suite : une fenêtre ChatGPT Plus donne environ **1 h** d'Astra, puis **~4 h** d'attente.

## 2 · 0:39 — Installation en 3 étapes

![Choisir le dossier de travail dans Codex](frames/02-installation-choisir-le-dossier.jpg)

![Page de téléchargement de ChatGPT pour Windows](frames/02b-installation-chatgpt-windows.jpg)

- Il faut **ChatGPT Plus** (c'est là que vit Astra) ; tout le reste est gratuit.
- **Étape 1 :** télécharger l'application ChatGPT pour ordinateur et se connecter — Codex est déjà dedans, rien d'autre à installer.
- **Étape 2 :** ouvrir la page GitHub du skill, cliquer **Code → Download ZIP** et dézipper dans un nouveau dossier.
- **Étape 3 :** dans l'application, ouvrir Codex, choisir ce dossier, puis sélectionner **GPT-6.3 Astra** dans le menu des modèles.
- Si un outil manque (Node, Python, FFmpeg), Astra le signale et propose de l'installer.
- **Chez nous :** le dossier `starter/` est déjà installé (`npm ci`) et décrit dans le [README](../../README.md) ; sous Claude Code, le skill s'installe en deux commandes (`claude plugin marketplace add …` puis `claude plugin install …`).

## 3 · 1:11 — Ce que contient le skill gratuit

![Contenu du dépôt : prompts, starter, reference, checks](frames/03-contenu-du-skill.jpg)

Des fichiers texte lisibles, sans boîte noire :

- les prompts dans l'ordre et les corrections qui ont résolu de vrais problèmes (`PROMPTS.md`) ;
- un projet de départ avec **tout le monde pirate** : deux navires, les rochers, la mer, les lanternes (`starter/assets/`), les marionnettes et la recette de lumière (`reference/FINAL_LOOK.md`) ;
- les chiffres mesurés du style (`reference/STYLE_NUMBERS.md`) et la porte qualité en 27 lignes (`reference/GATE.md`) ;
- trois contrôles automatiques : image figée, caméra, collisions (`checks/`) ;
- les modèles de storyboard et de notes (`templates/`).

## 4 · 1:26 — L'étape que tout le monde saute : mesurer les références

![Mesurer les images de référence](frames/04-mesurer-les-references.jpg)

- Chaque session commence par le même prompt d'ouverture : *« Use the ricksclips-style-shorts skill. Read SKILL.md, PROMPTS.md, reference/STYLE_NUMBERS.md and reference/GATE.md first. My story is: [un paragraphe]. »*
- Puis on donne **des images à copier** : l'auteur a mis 6 images de son short « claw » dans un dossier et collé *« I put [N] reference shorts in [folder]. Pull full frames, not crops… »*. Astra en extrait des **chiffres** : luminosité, couleur, noirs des ombres.
- La phrase la plus importante du skill : *« From now on, judge every frame we make right next to the matching reference frame, at the same size. If it doesn't hold up there, don't show it to me. »*
- Avant de construire une foule, demander **combien de personnages** les références utilisent vraiment et comment elles les répètent.
- Pourquoi : « make it look good » ne dit rien à un modèle ; « des ombres aussi sombres que ça » (avec un chiffre) dit tout.
- **Chez nous :** `PROMPTS.md` étape 1, `reference/STYLE_NUMBERS.md`, et la planche `docs/moodboard/planche-reference-ricksclips.jpg`.

## 5 · 2:16 — Le premier essai brut d'Astra

![Premier essai : le prompt du capitaine et du tonneau de rhum](frames/05-premier-essai-brut.jpg)

![Les trois contrôles passent sur le premier rendu](frames/05b-trois-controles-passes.jpg)

- Prompt : *un capitaine sur le pont d'un navire verse un tonneau de rhum sur le moussaillon, qui n'est pas amusé ; 5 s vertical.*
- **13 minutes et ~109 000 tokens** plus tard, le plan existe, les trois contrôles passent… et pourtant « on dirait un jeu mobile ».
- La leçon : **un contrôle ne dit pas si c'est beau**. Il dit seulement que rien ne gèle, que la caméra ne tremble pas et que rien ne traverse. Seule la comparaison avec la référence juge le look.
- Version de l'époque : le skill ne fournissait qu'un début de monde. Aujourd'hui il embarque le monde fini (2 navires, rochers, mer, lanternes), les marionnettes et la recette de lumière : Astra ne part plus de zéro.
- **Chez nous :** `reference/FINAL_LOOK.md` (recette du look « final ») et le look « v1 » (`--props=v1.json`) pour le tutoriel.

## 6 · 3:03 — One sheet : chaque gag tombe sur un mot

![One sheet : le tableau des plans](frames/06-one-sheet-tableau-des-plans.jpg)

- Le script devient **un seul tableau** : chaque plan, ce qu'on voit, et **le mot** sur lequel le gag tombe.
- Exemple montré : le garçon vérifie les canons sur les mots *« four cannons »* et ses épaules s'affaissent.
- **Les gags sont accrochés aux mots, pas aux secondes** : quand la voix définitive est enregistrée, chaque gag glisse tout seul sur son mot.
- On ajuste ensuite le script au débit de la voix pour tenir en 60 s **sans accélérer de plus de 3 %**.
- On tient une liste de **notes numérotées** : chaque remarque reçoit un numéro et chaque image est vérifiée contre toute la liste avant d'être montrée.
- **Chez nous :** [`templates/ONE_SHEET.md`](../../plugins/ricksclips-style-shorts/skills/ricksclips-style-shorts/templates/ONE_SHEET.md), et notre version remplie : [`docs/storyboard/ONE_SHEET.md`](../storyboard/ONE_SHEET.md) + [`NOTES.md`](../storyboard/NOTES.md).

## 7 · 3:45 — Le vrai test : un shot inédit

![Direction écrite par Astra pour un plan inédit](frames/07-direction-nouveau-shot.jpg)

![Planches du nouveau plan (capitaine ennemi, sloop, mousse, navire de guerre)](frames/07b-planches-du-nouveau-shot.jpg)

- Un plan que le skill n'a jamais vu : le capitaine ennemi rit, le petit sloop, le mousse qui compte les canons, puis le navire de guerre.
- Astra écrit **d'abord sa direction** : une impulsion de rire toutes les 7 images, la tête puis le chapeau décalés d'un temps ; le mousse compte les canons sur « four cannons » et ses épaules tombent.
- Résultat : **15 minutes, ~180 000 tokens**, 7 s (210 images), les trois contrôles passent — 0 collision sur 210 images, 0 tremblement, rien de figé.
- Même monde, mêmes marionnettes, même lumière : un plan inédit au niveau de l'original.
- **Chez nous :** `templates/DIRECTION.md` — écrire la direction d'un gag avant de le construire (anticipation, action, dépassement, retombée, réaction chiffrée).

## 8 · 4:30 — Le dossier : 12 images du look

![12 images d'ambiance déposées dans un dossier](frames/08-dossier-12-images-du-look.jpg)

- 12 images d'un short pirate **au crépuscule** sont déposées dans un dossier, avec le prompt : *« I added [12] frames from a professional pirate-ship short in [folder]. This is the target ATMOSPHERE and finish: match it as closely as possible. Study them first and write down what makes them look the way they do… »*
- Astra décrit ce qu'il voit : ciel indigo lisse qui s'éclaircit en pervenche à l'horizon ; lanterne au centre presque blanc, halo jaune pâle court, puis large flaque orange qui meurt sur les planches.
- Puis il **se mesure** : luminosité médiane 37,7 contre 38 pour la référence la plus proche.
- **23 minutes plus tard**, mêmes personnages, même timing, mais à l'heure bleue : lanternes qui sont de vraies lumières, flaques chaudes sur le bois et les marionnettes, brume, rayons, reflets sur la mer.
- Il dit aussi honnêtement **où la référence gagne encore** : reflets de mer trop serrés, traits plus lourds, rayons trop uniformes.
- **Chez nous :** le dossier de 12 images n'est pas fourni ; voir la planche de référence maison et la règle « comparer chaque image à la référence, à la même taille ».

## 9 · 5:44 — Marionnettes en carte et jeu d'acteur

![Marionnettes en carte : la tête face caméra, les vêtements sur un cylindre](frames/09-marionnettes-en-carte.jpg)

- **La tête fait toujours face à la caméra** ; le torse garde le même contour ; les vêtements sont dessinés enroulés autour d'un cylindre, donc le motif glisse comme l'étiquette d'une canette quand le personnage tourne (jamais de contour papier fin).
- On obtient **une marionnette à copier** : même uniforme, visages différents, et deux voisins jamais identiques.
- **Le jeu d'acteur :** avant chaque gag, un fichier de direction — qui fait quoi image par image, et qui réagit combien d'images plus tard.
- Chaque gag démarre **en pleine action** et la caméra ne s'arrête jamais (lent push-in pendant l'action, jamais de shake).
- **Chez nous :** `starter/src/puppet.ts`, `starter/src/world.ts`, `starter/src/opening/kit/muneco3/`, `templates/DIRECTION.md`.

## 10 · 6:16 — Les trois contrôles, et ce qu'ils ont attrapé

![Le contrôle caméra a attrapé Astra sur l'ouverture au crépuscule](frames/10-trois-controles-attrapent.jpg)

- **Trois contrôles sur chaque rendu :** est-ce que quelque chose se fige ? La caméra tremble-t-elle (shake, zooms brutaux, mouvements en deux temps) ? Est-ce que quelque chose traverse autre chose ?
- Ils ont attrapé Astra sur l'ouverture au crépuscule : **1 shake, 10 zooms brutaux, 2 mouvements en deux temps** (et la fenêtre d'utilisation s'est épuisée pendant qu'Astra réécrivait la caméra).
- Prompt correctif : *« Fix it, then turn it into a rule in the notes file and, if it can be measured, into a check that runs on every shot from now on. »*
- Le skill fournit aussi les corrections des shorts précédents : la pièce sortie violette (lampes orange + bleu faible → pousser vers le jaune et le cyan) et la main devenue blanche quand le personnage pointe.
- **Puis le son et la finition :** ~3 effets par seconde calés sur une image, musique bien sous la voix (~20 LU), sous-titres mot à mot toujours affichés ; et enfin la porte qualité (`GATE.md`) avec la phrase « dis-moi honnêtement où la référence gagne encore ».
- **Chez nous :** `checks/still_frame.py`, `checks/smooth_camera.py`, `starter/checks/collisions.ts`, `reference/GATE.md`.

## 11 · 7:14 — Astra est-il meilleur que Claude ?

![Comparaison Claude vs GPT-6.3 Astra](frames/11-astra-vs-claude.jpg)

- **67 tests publics dans 33 vidéos :** GPT-6.3 Astra gagne 46 fois, Claude 14, 7 ex æquo.
- Astra l'emporte surtout en **3D et lumière** ; Claude sur **l'histoire, le script et la conception de jeu**.
- Dans ce test-ci, c'est **le skill qui porte le look** ; Astra apporte en plus un nouveau plan en 15 minutes et le relighting depuis 12 images.
- Côté Claude : même skill, mêmes prompts, deux commandes d'installation du plugin dans Claude Code.

## 12 · 7:49 — Ce qu'une heure de ChatGPT Plus achète vraiment

![Fenêtre d'utilisation épuisée](frames/12-limite-d-usage.jpg)

- ChatGPT Plus = **20 $/mois**. Chaque fenêtre d'utilisation donne environ **1 h** d'Astra (800 000 à plus d'un million de tokens), puis Codex s'arrête et indique quand revenir — environ **4 h plus tard**.
- Chiffres réels de l'auteur :

| Travail | Temps | Tokens |
|---|---:|---:|
| Premier essai brut | 13 min | ~109 000 |
| Plan 2 depuis zéro (7 s, 210 images) | 15 min | ~180 000 |
| Relighting crépuscule des deux plans | 23 min | ~730 000 (fenêtre épuisée) |

- Une fenêtre = **un nouveau plan** ou **le relighting de deux plans**. L'auteur a casé 3 fenêtres dans une journée (14 h, 19 h, minuit) : quelques plans par jour, pas un short entier.
- Erreur à éviter : lancer un gros travail en fin de fenêtre. **Commencer par les gros travaux, garder les petites corrections pour la fin.**
- *Chiffres rapportés par la vidéo, non revérifiés de notre côté.*

## 13 · 8:49 — Peut-on gagner de l'argent avec ces shorts ?

![Shorts rendus dans le style](frames/13-shorts-rendus.jpg)

- La chaîne de l'auteur : **7,02 millions de vues Shorts sur les 90 derniers jours**, avec un peu moins de 3 200 abonnés.
- YouTube paie les **histoires originales** : écrire les siennes. Le skill apporte le look ; Astra ou Claude fait le travail.

## 14 · 9:07 — La suite : un short complet de 60 s avec Astra

![La suite : un short complet de 60 secondes](frames/14-suite-short-60s.jpg)

- Prochaine vidéo annoncée : donner à Astra **un short entier de 60 s** sur un seul plan Plus, en comptant chaque fenêtre.
- Le skill est gratuit, le lien est dans la description de la vidéo.

---

## Ce que ça change pour notre projet

1. **Ordre de travail :** planche de référence (`docs/moodboard/`) → one sheet (`docs/storyboard/ONE_SHEET.md`) → monde → marionnettes → direction par gag → 3 contrôles → son et couleur → `GATE.md`.
2. **Voix off française :** le storyboard est ancré sur les **mots** ; quand la voix définitive est générée, on produit `words.json` (début/fin de chaque mot) et les gags se calent dessus, sans accélérer la voix de plus de 3 %.
3. **Le storyboard fourni est une proposition** (« Bienvenue chez AMESE ! », 12 plans, ~60 s) : tout se remplace — histoire, prénoms, lieu — sans changer la méthode.
4. **Le dossier de 12 images de référence n'existe pas dans le skill :** la vidéo le précise elle-même. À nous de constituer notre propre dossier d'images cibles et de le mesurer.
