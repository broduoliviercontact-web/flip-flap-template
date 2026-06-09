# @metableton/flip-flap-counter

Un petit package JavaScript/React pour créer un compteur visuel style **flip-flap / split-flap display** : chiffres mécaniques, affichage de statistiques, compteurs annuels, dashboards, infographies web, etc.

Le package est pensé pour deux mondes :

- **React** : composant visuel prêt à intégrer dans un site Vite, Astro, Next, etc.
- **Max/MSP** : logique JavaScript utilisable avec **Node for Max** via `node.script`.

> Important : React ne tourne pas directement dans Max/MSP. Dans Max, on utilise uniquement la partie **core JS** / **Node for Max**. Le rendu visuel Max peut ensuite être fait avec `textbutton`, `lcd`, `jit.gl.text`, `jsui`, Jitter, etc.

---

## Aperçu rapide

```jsx
import { FlipFlapCounter } from "@metableton/flip-flap-counter";
import "@metableton/flip-flap-counter/react/style.css";

export default function App() {
  return (
    <FlipFlapCounter
      label="Viols en France / an"
      value={132300}
      minDigits={6}
      suffix="/an"
      size="xl"
      theme="dark"
    />
  );
}
```

Autre exemple avec une carte statistique complète :

```jsx
import { StatisticCard } from "@metableton/flip-flap-counter";
import "@metableton/flip-flap-counter/react/style.css";

export default function App() {
  return (
    <StatisticCard
      title="Faim dans le monde"
      subtitle="Estimation annuelle"
      value={9000000}
      suffix=" morts/an"
      minDigits={7}
      source="Source à renseigner"
      theme="terminal"
    />
  );
}
```

---

## Structure du projet

```txt
flip-flap-counter/
  package.json
  README.md
  LICENSE
  test-core.mjs
  src/
    core/
      formatCounter.js
      createCounterState.js
      index.js
    react/
      FlipFlapCounter.jsx
      FlipDigit.jsx
      StatisticCard.jsx
      FlipFlapCounter.css
      index.js
    max/
      counter.node.cjs
  examples/
    react-vite/
      index.html
      package.json
      src/
        App.jsx
        demo.css
```

### Les trois parties importantes

| Partie | Usage | Fichiers |
|---|---|---|
| Core JS | Formater un nombre en caractères, sans React | `src/core/` |
| React UI | Afficher le compteur animé dans un site web | `src/react/` |
| Max/MSP | Recevoir des messages Max et sortir des chiffres | `src/max/counter.node.cjs` |

---

## Installation pour développer en local

Dézippe le dossier, puis :

```bash
cd flip-flap-counter
npm install
npm run test:core
```

Lance ensuite la démo React/Vite :

```bash
npm run demo:install
npm run dev
```

Vite affichera une URL locale, généralement :

```txt
http://localhost:5173
```

---

## Utilisation dans un projet React/Vite

Dans ton app :

```bash
npm install @metableton/flip-flap-counter
```

Puis :

```jsx
import { FlipFlapCounter } from "@metableton/flip-flap-counter";
import "@metableton/flip-flap-counter/react/style.css";

export default function App() {
  return (
    <FlipFlapCounter
      value={132300}
      label="Compteur annuel"
      minDigits={6}
      separator=" "
      suffix="/an"
      animate={true}
      size="lg"
      theme="dark"
    />
  );
}
```

---

## Utilisation avec `StatisticCard`

`StatisticCard` est pratique pour ton projet **world monitor** ou pour une page de stats.

```jsx
import { StatisticCard } from "@metableton/flip-flap-counter";
import "@metableton/flip-flap-counter/react/style.css";

export default function Stats() {
  return (
    <StatisticCard
      title="Viols en France"
      subtitle="Estimation annuelle"
      value={132300}
      suffix="/an"
      minDigits={6}
      source="Source à préciser"
      theme="dark"
    />
  );
}
```

Tu peux ensuite créer une grille :

```jsx
const stats = [
  {
    title: "Viols en France",
    subtitle: "Estimation annuelle",
    value: 132300,
    suffix: "/an",
    source: "Source à préciser",
  },
  {
    title: "Faim dans le monde",
    subtitle: "Décès liés à la faim",
    value: 9000000,
    suffix: "/an",
    source: "Source à préciser",
  },
];

export default function WorldMonitorGrid() {
  return (
    <div className="grid">
      {stats.map((stat) => (
        <StatisticCard key={stat.title} {...stat} theme="terminal" />
      ))}
    </div>
  );
}
```

---

## Props React

### `FlipFlapCounter`

| Prop | Type | Défaut | Description |
|---|---:|---:|---|
| `value` | `number` | requis | Valeur numérique à afficher |
| `label` | `string` | — | Petit titre au-dessus du compteur |
| `minDigits` | `number` | `0` | Nombre minimum de chiffres, avec zéros au début si besoin |
| `separator` | `string` | `" "` | Séparateur de milliers |
| `prefix` | `string` | `""` | Texte avant le nombre |
| `suffix` | `string` | `""` | Texte après le nombre |
| `decimals` | `number` | `0` | Nombre de décimales |
| `animate` | `boolean` | `true` | Active/désactive l’animation CSS |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Taille du compteur |
| `theme` | `"dark" \| "light" \| "terminal"` | `"dark"` | Thème visuel |

### `StatisticCard`

| Prop | Type | Description |
|---|---:|---|
| `title` | `string` | Titre principal de la carte |
| `subtitle` | `string` | Sous-titre optionnel |
| `source` | `string` | Source affichée en bas de carte |
| `value` | `number` | Valeur transmise au compteur |
| `...counterProps` | — | Toutes les props de `FlipFlapCounter` |

---

## Utilisation Core JS sans React

La partie core peut servir dans Node, dans un agent, dans un script, ou dans Max/MSP.

```js
import { formatCounter, createCounterState } from "@metableton/flip-flap-counter/core";

const result = formatCounter(132300, {
  minDigits: 6,
  separator: " ",
  suffix: "/an",
});

console.log(result.displayText);
// 132 300/an

console.log(result.digits);
// ["1", "3", "2", "3", "0", "0"]

console.log(result.chars);
// caractères complets, avec séparateur et suffixe
```

---

## Utilisation dans Max/MSP avec Node for Max

### 1. Créer un patch Max

Dans Max, crée un objet :

```txt
[node.script counter.node.cjs]
```

Place `counter.node.cjs` dans le même dossier que ton patch, ou utilise un chemin vers le fichier dans `src/max/`.

### 2. Installer les dépendances si besoin

Pour ce script précis, il n’y a pas besoin de dépendance externe à part `max-api`, fourni par Node for Max.

Si plus tard tu ajoutes un vrai package npm dans le dossier du patch, tu pourras envoyer :

```txt
script npm install
```

à l’objet `node.script`.

### 3. Messages Max disponibles

```txt
bang
```

Répond :

```txt
ready flip-flap-counter
```

Configurer le compteur :

```txt
config minDigits 6 separator " " suffix /an
```

Envoyer une valeur :

```txt
set 132300
```

Sorties attendues :

```txt
text 132 300/an
chars 1 3 2   3 0 0 / a n
digits 1 3 2 3 0 0
```

### 4. Idée de routing dans Max

Tu peux router comme ça :

```txt
[node.script counter.node.cjs]
|
[route text chars digits]
```

Ensuite :

- `text` peut aller vers un affichage global.
- `digits` peut aller vers un `unpack s s s s s s`.
- Chaque chiffre peut piloter un `textbutton`, un `lcd`, un `jit.gl.text`, un `jsui`, etc.

Exemple conceptuel :

```txt
[message: set 132300]
|
[node.script counter.node.cjs]
|
[route digits]
|
[unpack s s s s s s]
```

---

## Procédure pour pousser le projet sur GitHub

### Option A — Depuis le site GitHub

1. Va sur GitHub.
2. Clique sur **New repository**.
3. Nom du repo conseillé :

```txt
flip-flap-counter
```

4. Description possible :

```txt
Reusable flip-flap / split-flap counter for React, JavaScript, and Max/MSP Node for Max.
```

5. Choisis **Public** si tu veux en faire un projet open-source.
6. Ne coche pas “Add a README”, car le projet en a déjà un.
7. Clique sur **Create repository**.

Ensuite, dans ton terminal :

```bash
cd flip-flap-counter

git init
git add .
git commit -m "Initial commit: add flip-flap counter package"

git branch -M main
git remote add origin https://github.com/TON-USER/flip-flap-counter.git
git push -u origin main
```

Remplace `TON-USER` par ton pseudo GitHub.

Pour toi, ça pourrait être par exemple :

```bash
git remote add origin https://github.com/broduoliviercontact-web/flip-flap-counter.git
```

---

### Option B — Avec GitHub CLI

Si `gh` est installé :

```bash
cd flip-flap-counter

git init
git add .
git commit -m "Initial commit: add flip-flap counter package"

gh repo create flip-flap-counter --public --source=. --remote=origin --push
```

---

## Procédure complète recommandée pour toi

Voici la version la plus simple à copier-coller :

```bash
cd ~/Desktop
unzip flip-flap-counter.zip
cd flip-flap-counter

npm install
npm run test:core
npm run demo:install
npm run dev
```

Si la démo fonctionne, dans un autre terminal :

```bash
cd ~/Desktop/flip-flap-counter

git init
git add .
git commit -m "Initial commit: add flip-flap counter package"

git branch -M main
git remote add origin https://github.com/broduoliviercontact-web/flip-flap-counter.git
git push -u origin main
```

Si Git te dit que le repo distant n’existe pas encore, crée d’abord le repo sur GitHub avec le même nom :

```txt
flip-flap-counter
```

---

## Publier sur npm, plus tard

Quand le repo GitHub sera propre, tu pourras publier sur npm.

### 1. Créer ou vérifier ton compte npm

```bash
npm whoami
```

Si tu n’es pas connecté :

```bash
npm login
```

### 2. Vérifier le package

```bash
npm pack --dry-run
```

### 3. Publier

Comme le package s’appelle `@metableton/flip-flap-counter`, il est dans un scope. Pour un package public scopé :

```bash
npm publish --access public
```

Si tu n’as pas encore le scope `@metableton`, tu peux soit le créer sur npm, soit renommer temporairement le package dans `package.json` :

```json
{
  "name": "flip-flap-counter"
}
```

Puis publier :

```bash
npm publish
```

---

## Roadmap

Idées pour les prochaines versions :

- animation plus réaliste avec ancien chiffre / nouveau chiffre ;
- mode `countUp` animé ;
- mode “world monitor” avec plusieurs cartes ;
- composant Web Component sans React ;
- patch Max exemple `.maxpat` ;
- rendu `jsui` Max/MSP ;
- version Jitter avec vraie animation mécanique ;
- export d’images/vidéos pour réseaux sociaux.

---

## Licence

MIT.
