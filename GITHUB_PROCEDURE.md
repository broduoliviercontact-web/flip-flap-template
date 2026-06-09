# Procédure GitHub — flip-flap-counter

Ce fichier sert de pense-bête rapide pour mettre le projet sur GitHub.

## 1. Tester avant de pousser

```bash
cd flip-flap-counter
npm install
npm run test:core
npm run demo:install
npm run dev
```

Si la démo Vite fonctionne, tu peux pousser.

## 2. Créer le repo GitHub

Sur GitHub :

- New repository
- Nom : `flip-flap-counter`
- Public
- Ne pas cocher “Add README”
- Create repository

## 3. Premier push

```bash
cd flip-flap-counter

git init
git add .
git commit -m "Initial commit: add flip-flap counter package"

git branch -M main
git remote add origin https://github.com/broduoliviercontact-web/flip-flap-counter.git
git push -u origin main
```

## 4. Si le remote existe déjà

```bash
git remote -v
```

Si l’URL est mauvaise :

```bash
git remote set-url origin https://github.com/broduoliviercontact-web/flip-flap-counter.git
```

Puis :

```bash
git push -u origin main
```

## 5. Pour les prochains commits

```bash
git status
git add .
git commit -m "Describe the change"
git push
```

## 6. Tags de version

Quand tu veux créer une release :

```bash
git tag v0.1.0
git push origin v0.1.0
```

Ensuite, sur GitHub : Releases → Draft a new release → choisir `v0.1.0`.
