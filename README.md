# Portfolio d’Ivann Benini

Portfolio personnel consacré à mon parcours, mes compétences et mes projets en développement informatique. Le site accompagne ma recherche de stage et présente notamment mes expériences en développement web, API, données et automatisation.

![Aperçu du portfolio](docs/preview.png)

## Fonctionnalités

- présentation du profil et de l’objectif professionnel ;
- compétences regroupées par domaine ;
- parcours de formation et expériences professionnelles ;
- sélection de projets avec leur contexte et leurs technologies ;
- mise en page responsive et navigation accessible au clavier ;
- animations respectant la préférence de réduction des mouvements.

## Technologies

- HTML5 sémantique ;
- CSS3 sans framework ;
- JavaScript natif ;
- déploiement statique avec Netlify.

## Lancer le site localement

Le projet ne nécessite ni installation de dépendances ni étape de compilation.

```bash
git clone https://github.com/Ivannbenini/portfolio-benini.git
cd portfolio-benini
python -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000` dans un navigateur.

## Structure

```text
portfolio-benini/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   ├── favicon.svg
│   │   └── ivann-benini.jpg
│   └── js/
│       └── script.js
├── docs/
│   └── preview.png
├── index.html
├── netlify.toml
└── README.md
```

## Déploiement

Le fichier `netlify.toml` publie directement la racine du dépôt. Chaque mise à jour de la branche reliée à Netlify peut ainsi déclencher un nouveau déploiement du site statique.

## Données personnelles

Le dépôt limite volontairement les coordonnées publiques aux informations nécessaires à une prise de contact professionnelle. Aucun CV contenant des données personnelles supplémentaires n’est versionné dans le projet.

## Auteur

[Ivann Benini](https://github.com/Ivannbenini)
