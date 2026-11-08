# Portfolio – Evelyne Dramé

Portfolio React (Vite) : accueil avec effet machine à écrire, Qui suis-je, Compétences, Formation, Expériences, Projets, Contact, thème clair/sombre, menu mobile, CV téléchargeable.

## Lancer le projet

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # version de production dans dist/
```

## Modifier le contenu

Tout le texte est dans **`src/data/profile.js`** : profil, liens, compétences, formation, expériences, projets.

À compléter :
- `socials.linkedin` et `socials.github` : vos URL (les icônes apparaissent automatiquement)
- `projects` : vos vrais projets. Ajoutez une capture dans `public/` (par ex. `public/projet1.jpg`) et indiquez `image: '/projet1.jpg'`, plus les liens `demo` et `code`.

Le CV téléchargeable est `public/CV-Evelyne-Drame.pdf` : remplacez-le pour le mettre à jour.

## Structure

```
src/
  data/profile.js      ← le contenu
  components/          ← Navbar, Hero, About, Skills, Timeline, Projects, Contact
  styles.css           ← couleurs et mise en page (variables en haut du fichier)
```

## Mise en ligne

`npm run build` puis déposez le dossier `dist/` sur Netlify, Vercel ou GitHub Pages.
