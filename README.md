# VirtualR

VirtualR est une landing page moderne dédiée aux outils de réalité virtuelle, à l’édition collaborative d’expériences immersives et au développement d’applications VR.

Cette interface responsive présente les fonctionnalités, le fonctionnement, les offres tarifaires, les témoignages et les liens utiles du projet.

## Aperçu

Le site est composé des sections suivantes :

- Navigation responsive avec menu mobile
- Section hero avec appels à l’action
- Présentation des fonctionnalités
- Présentation du workflow
- Formules tarifaires
- Témoignages utilisateurs
- Pied de page avec liens utiles

## Fonctionnalités

- Interface responsive adaptée aux écrans mobiles et ordinateurs
- Navigation claire vers les différentes sections
- Présentation des fonctionnalités de VirtualR
- Mise en avant du processus de création
- Affichage des plans tarifaires
- Section témoignages
- Icônes vectorielles avec Lucide React
- Styles construits avec Tailwind CSS

## Technologies utilisées

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Lucide React](https://lucide.dev/)
- [ESLint](https://eslint.org/)
- JavaScript

## Installation

### Prérequis

- Node.js
- npm

### Cloner le projet

```bash
git clone https://github.com/issaniang17/virtualr.git
cd virtualr
```

### Installer les dépendances

```bash
npm install
```

## Utilisation

### Développement local

```bash
npm run dev
```

L’application est généralement accessible sur :

```text
http://localhost:5173
```

### Générer une version de production

```bash
npm run build
```

Les fichiers de production sont générés dans le dossier `dist`.

### Prévisualiser la build

```bash
npm run preview
```

### Vérifier le code

```bash
npm run lint
```

## Scripts disponibles

| Script | Commande | Description |
|---|---|---|
| Développement | `npm run dev` | Lance le serveur Vite |
| Build | `npm run build` | Génère la version de production |
| Lint | `npm run lint` | Analyse le code avec ESLint |
| Preview | `npm run preview` | Prévisualise la build locale |

## Structure du projet

```text
virtualr/
├── public/                 Ressources publiques
├── src/
│   ├── assets/             Images et ressources visuelles
│   ├── components/         Composants React
│   │   ├── FeatureSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pricing.jsx
│   │   ├── Testimonials.jsx
│   │   └── Workflow.jsx
│   ├── constants/          Données de contenu
│   ├── App.css             Styles spécifiques à l’application
│   ├── App.jsx             Composition principale de la page
│   ├── index.css           Styles globaux et Tailwind CSS
│   └── main.jsx            Point d’entrée React
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Composants principaux

- `Navbar` : navigation principale et menu mobile
- `HeroSection` : présentation principale et appels à l’action
- `FeatureSection` : fonctionnalités proposées
- `Workflow` : étapes du processus VR
- `Pricing` : plans tarifaires
- `Testimonials` : avis des utilisateurs
- `Footer` : informations et liens du pied de page

## Auteur

Développé par [issaniang17](https://github.com/issaniang17).

## Licence

Ce projet ne contient pas encore de licence explicite.
