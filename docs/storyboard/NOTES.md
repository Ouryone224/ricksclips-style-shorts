# Notes — Bienvenue chez AMESE !

Liste numérotée de toutes les consignes / corrections. Chaque image est vérifiée contre toute la liste avant d'être montrée.
(Reprend `templates/NOTES.md` : ajouter chaque nouvelle note le jour où elle est donnée.)

1. **Format :** 1080 × 1920, 30 i/s. Figures entières à 25–50 % de la hauteur du cadre dans les plans d'histoire ; 34–44 % pour le dialogue.
2. **Voix off française** (~60 s), sous-titres **mot à mot** toujours affichés (Montserrat 800), zone des sous-titres libre de visages ; ne jamais accélérer la voix de plus de 3 % pour tenir la durée.
3. **Gags ancrés sur les mots, pas sur les secondes** : table `docs/storyboard/ONE_SHEET.md` ; timing final dans `words.json`.
4. **Style Ricks Clips :** personnages 2D en carte, tête toujours face caméra, vêtements enroulés sur un cylindre, shine fixe sur tête / cheveux / vêtements ; deux voisins jamais identiques.
5. **Lumière :** lampes et lumières qui projettent réellement une flaque chaude et une ombre ; ombres violet-indigo, jamais grises ; tone mapping neutre, pas de teinte unique sur toute la scène ; brume uniquement par distance.
6. **Caméra :** une cloche par mouvement (accélère, un seul pic, ralentit) ; jamais de shake ; au plus un accent d'1 image (+2 %) sur un impact réel ; rien ne doit être figé.
7. **Acting :** chaque gag démarre en pleine action ; anticipation 4–6 i, action 1–2 i, dépassement, retombée 6–10 i ; les autres réagissent +6 à 9 i après.
8. **Musique** libre de droits ~20 LU sous la voix ; ~3 bruitages par seconde calés sur les mots.
9. **Trois contrôles avant de montrer :** `npm run collisions` (dans `starter/`) → NO COLLISIONS ; `python checks/still_frame.py` → PASS ; `python checks/smooth_camera.py` → PASS.
10. **Porte qualité** `reference/GATE.md` remplie avant toute livraison, avec la vérité sur ce que la référence fait encore mieux.
