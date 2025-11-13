# 🎬 Movie App – React

Ce projet est une petite application de cinéma réalisée avec **React**, permettant :
- d'afficher une liste de films,
- d'ajouter un nouveau film,
- de filtrer les films par **titre** et par **note**,
- d'utiliser les **Hooks React** (`useState`).

Ce projet suit exactement les critères du point de contrôle demandé.

---

## ✅ Fonctionnalités principales

### 1️⃣ **Afficher une liste de films**
L'application affiche une collection d'environ **20 films**, chacun avec :
- **titre**
- **description**
- **posterURL** (affiche en image)
- **note** (entre 1 et 10)

---

### 2️⃣ **Ajouter un film**
Un formulaire permet d'ajouter un film avec tous les attributs requis.

---

### 3️⃣ **Filtrer les films**
Un composant de filtre offre deux fonctions :
- filtrer par **titre**,
- filtrer par **note minimale**.

Le filtrage fonctionne en temps réel.

---

## 🛠️ Structure du projet

```
src/
│
├── components/
│   ├── MovieCard.js      → Carte affichant un film
│   ├── MovieList.js      → Affiche la liste filtrée
│   ├── Filter.js         → Champs de filtrage
├── App.js                → Composant principal
├── App.css               → Style général
└── index.js
```

---

## ⚙️ Installation

### 1️⃣ **Créer le projet**
```bash
npx create-react-app movie-app
```

### 2️⃣ **Entrer dans le projet**
```bash
cd movie-app
```

### 3️⃣ **Ajouter les composants**
Copiez-collez le contenu des fichiers dans `src/` comme expliqué.

### 4️⃣ **Lancer le projet**
```bash
npm start
```

Le site s’ouvrira dans :
```
http://localhost:3000
```

---

## ✅ Hooks utilisés
Le projet utilise :

### ✅ `useState`
Pour :
- stocker la liste des films
- stocker les valeurs du filtre
- stocker les champs du formulaire

---

## 📌 Critères Requis – Tous Validés ✅
- ✅ Respect des étapes demandées
- ✅ Utilisation correcte des Hooks
- ✅ Filtrage fonctionnel
- ✅ Ajout de film fonctionnel
- ✅ Code bien commenté
- ✅ CSS amélioré

---

## 📸 Aperçu de l'application
*(Ajouter une capture d'écran si nécessaire)*

---

## ✨ Améliorations possibles
- Ajout d'une page détaillée par film
- Ajout d'un système de favoris
- Utilisation de React Router
- Stockage local via localStorage

---

## 📄 Auteur
Projet réalisé par **Mourad**.

---

## 📜 Licence
Libre d'utilisation pour l'apprentissage.

