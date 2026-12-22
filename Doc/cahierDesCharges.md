# E-ADN : Convertisseur et analyse d'ADN.
---

## Cahier des charges
***

### Contexte & Objectif

Le contexte de E-ADN est de créer une interface homme-machine capable d'analyser des ADN au travers de séquences, d'images ou autres. L'utilisateur aura la possibilité de naviguer dans l'application et pourra importer des séquences, les écrires lui même ou même importer une image.

L'objectif de cette application est avant tout pour rendre ces fonctionnalités gratuite et simple d'utilisation. Son second objectif est également pour nourrir mes connaissances de développeur au sein d'un projet rejoignant informatique et biologie.

### Public cible & personas

Le public cible seront toutes personnes travaillant dans le domaine de la biology, plus précisement dans les ADN et autres. Elle comptera donc des chercheurs, enseignants, étudiant...

**Personas**

* **L'enseignant** => Il va utiliser l'application soit pour créer des exercices à partir de celui-ci ou alors pour s'aider lors des corrections d'évaluation en mettant directement les besoins nécessaires.
* **L'étudiant** => Il va utiliser l'application comme aide pour ses devoirs ou bien des exercices / recherche qu'il devra faire.
* **Le chercheur** => Il va utiliser l'application pour accelerer le temps qu'il prend pour trouver un résultat.

***

### Fonctionnalités classées en MVP
***

| ID | Fonctionnalité | Comportement attendu | Critère de validation |
| :--- | :--- | :--- | :--- |
| **M1** | Saisie de séquence ADN | Zone de texte (`textarea`) avec bouton **Convertir** (et/ou mise à jour automatique) et bouton **Effacer**. | Accepte `A`, `T`, `G`, `C` (insensible à la casse ; espaces et retours à la ligne ignorés). |
| **M2** | Brin complémentaire | Affichage du brin complémentaire (`A↔T`, `G↔C`) aligné avec la saisie. | Longueur identique à celle de la séquence valide saisie. |
| **M3** | Transcription en ARN | Affichage de l'ARN messager (`T` remplacé par `U`). | Aucun `T` ne subsiste dans la sortie ARN. |
| **M4** | Traduction en acides aminés | Découpage par codons (blocs de 3 bases) et affichage de la chaîne d'acides aminés (ou `STOP`). | Chaque codon valide est traduit selon le code génétique ; un reliquat de 1 ou 2 bases affiche un indicateur « incomplet » sans erreur. |
| **M5** | Détection d'erreur claire | Message visible sous le champ en cas de caractère interdit (ex. `B`, `X`, chiffres). | Les caractères invalides sont signalés et la conversion n'interrompt pas l'interface. |
| **M6** | Affichage lisible (IHM) | Cartes ou colonnes distinctes adaptées au format desktop. | Aucun chevauchement, police monospace sur les séquences, contrastes lisibles. |

**Hors périmètre du MVP**
- Coloration par famille d'acides aminés et surbrillance au clic
- Boutons d'exemples pré-remplis, copie en un clic, export CSV
- Mode sombre, import de fichiers FASTA, base de données ou authentification


### Exigences IHM & ergonomie

| ID | Critère | Comportement attendu | Critère de validation |
| :--- | :--- | :--- | :--- |
| **E1** | Lisibilité des séquences | Police à chasse fixe (`monospace`), espacement clair et découpage visuel en triplets/codons. | Aucun caractère collé ou ambigu à la lecture (ex. `G`/`C`/`O`/`0`). |
| **E2** | Affordance & états | États visuels distincts pour le repos, le survol (`hover`), le focus clavier, la désactivation et l'erreur. | L'utilisateur identifie immédiatement les zones interactives et l'état courant. |
| **E3** | Prévention & récupération d'erreur | Filtrage/signalement explicite des caractères invalides sans perte de la saisie en cours. | Un bouton **Effacer** permet de repartir à zéro en un clic. |
| **E4** | Retour immédiat | Mise à jour rapide des résultats (au clic ou en saisie) avec indicateur de longueur de séquence. | Le temps de réponse reste imperceptible sur les séquences de test. |
| **E5** | Contrastes & accessibilité | Ratios de contraste suffisants, `<label>` associés aux champs et navigation clavier logique. | Parcours complet au clavier (`Tab` / `Entrée`) sans blocage. |
| **E6** | Mise en page desktop | Structure aérée (cartes ou colonnes) adaptée à la fenêtre Tauri sans débordement horizontal. | Aucun chevauchement ni barre de défilement horizontale parasite à taille normale. |

### Architecture technique

- **Socle applicatif** : Tauri (`../src-tauri`) hébergeant une interface web locale (`src/`), sans backend distant ni base de données.
- **Stack front-end** : HTML5, CSS3 et JavaScript/TypeScript léger (compatible avec un démarrage simple dans WebStorm).
- **Séparation des responsabilités** :
  - `src/data/` : table du code génétique (codons → acides aminés / `STOP`) et règles de complémentarité.
  - `src/logic/` : fonctions pures de nettoyage, validation, complémentarité, transcription ARN et traduction (sans accès au DOM).
  - `src/ui/` : rendu des cartes, gestion des événements, messages d'erreur et mise à jour de l'affichage.
  - `src/styles/` : variables CSS (couleurs, typographie monospace, états d'interface).
- **Frontière Tauri** : logique biologique exécutée côté front-end pour le MVP ; commandes Rust (`../src-tauri/src`) réservées aux besoins natifs futurs.

### Critères d'évaluation

| Axe | Ce qui est observé | Niveau attendu (MVP) |
| :--- | :--- | :--- |
| **Fonctionnel** | Exactitude de la complémentarité, de la transcription et de la traduction (y compris codons `STOP` et reliquats). | 0 erreur sur les jeux de test de référence et aucun plantage sur entrée invalide. |
| **Ergonomie IHM** | Clarté du parcours, hiérarchie visuelle, messages d'erreur et lisibilité des séquences. | Compréhension immédiate sans notice externe. |
| **Qualité du code** | Découpage modulaire (`logic` séparé de `ui`), nommage clair, absence de code mort. | Fonctions de conversion testables et lisibles à l'oral. |
| **Tests utilisateurs** | Protocole court (3 à 5 tâches : saisie, erreur, effacement, lecture d'un `STOP`, codon incomplet). | Temps de réalisation, taux de réussite et liste d'irritants corrigés ou documentés. |
| **Maîtrise Tauri / WebStorm** | Projet structuré, lancement propre (`npm run tauri dev`), historique Git cohérent. | Démonstration live fluide sans dépendance à une connexion réseau. |