# EcoCenter - Système de Gestion de Centre de Recyclage

EcoCenter est une application Web moderne conçue pour simplifier et optimiser la gestion d'un centre de tri et de recyclage de déchets. Elle permet aux utilisateurs d'enregistrer leurs dépôts de matériaux recyclables, de suivre leur impact écologique (CO₂ économisé) et de consulter leurs statistiques via un tableau de bord dynamique. Les administrateurs peuvent gérer les types de matériaux acceptés, publier des événements de collecte et notifier les utilisateurs.

Ce projet a été entièrement migré d'une architecture initialement basée sur **Django** vers une architecture moderne basée sur **Spring Boot** pour le backend, tout en conservant une interface utilisateur réactive en **React**.

---

## 🚀 Fonctionnalités Clés

### 👤 Espace Utilisateur (Citoyen)
* **Authentification sécurisée** : Inscription et connexion (Jetons JWT).
* **Tableau de bord dynamique** : Visualisation des statistiques personnelles de recyclage via des graphiques (diagrammes circulaires et barres) et des indicateurs de performance (quantité totale recyclée, nombre de dépôts, etc.).
* **Gestion des Dépôts** : Enregistrement de nouveaux dépôts en spécifiant le matériau (Plastique, Papier, Verre, Métal, etc.), la quantité en kilogrammes et des notes facultatives.
* **Historique des Dépôts** : Consultation, modification et suppression de ses propres dépôts.
* **Notification en temps réel** : Suivi des notifications pour les événements de collecte organisés par le centre.
* **Réinitialisation de mot de passe** : Système de code sécurisé par email pour réinitialiser son mot de passe en cas d'oubli.

### 👑 Espace Administrateur (Staff)
* **Tableau de bord global** : Visualisation des quantités totales de matériaux recyclés par tous les utilisateurs du centre.
* **Gestion des Matériaux** : Ajout, modification et suppression des catégories de matériaux recyclables supportées (avec spécification de l'unité de mesure et des icônes associées).
* **Événements de collecte** : Création d'événements de collecte avec diffusion automatique de notifications à tous les utilisateurs enregistrés.

---

## 🛠️ Stack Technique

* **Frontend** :
  * Framework : [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
  * Icônes : [Lucide React](https://lucide.dev/)
  * Graphiques : [Recharts](https://recharts.org/)
  * Client HTTP : [Axios](https://axios-http.com/)
* **Backend** :
  * Framework : [Spring Boot 3.2.5 (Java 21)](https://spring.io/projects/spring-boot)
  * Base de données : [SQLite](https://www.sqlite.org/) (base relationnelle légère stockée dans le fichier `backend/ecocenter.db`, ne nécessite aucune installation de serveur SGBD externe)
  * ORM : Spring Data JPA / Hibernate
  * Sécurité : Spring Security + Authentification par Token JWT (JSON Web Tokens)
  * Messagerie : JavaMailSender (support pour l'envoi de mails de réinitialisation de mot de passe)
  * Utilitaires : Lombok

---

## 📂 Structure du Projet

```text
EcoCenter/
├── backend/                  # Application Spring Boot (Java)
│   ├── src/                  # Code source (Entities, Repositories, Controllers, Security)
│   ├── pom.xml               # Fichier de configuration Maven (Dépendances)
│   └── ecocenter.db          # Fichier de base de données SQLite pré-rempli
├── frontend/                 # Application Single Page React (Javascript)
│   ├── src/                  # Composants React, Contextes, Pages et Styles CSS
│   ├── package.json          # Fichier de configuration Node.js (Dépendances)
│   └── vite.config.js        # Configuration du serveur de développement Vite
├── start-backend.bat         # Script de démarrage rapide du backend sur Windows
└── start-frontend.bat        # Script de démarrage rapide du frontend sur Windows
```

---

## ⚙️ Configuration & Démarrage

### Prérequis
Pour exécuter ce projet localement, assurez-vous d'avoir installé :
1. **Java Development Kit (JDK) 21** ou supérieur.
2. **Node.js** (version 18 ou supérieure recommandée) et **npm**.

### Démarrage Automatique (Windows)
Pour lancer l'application très simplement :
1. Double-cliquez sur le script **`start-backend.bat`** pour démarrer le backend.
   * *Le backend compilera le code source à l'aide de Maven et se lancera sur le port `8000` (http://localhost:8000).*
2. Double-cliquez sur le script **`start-frontend.bat`** pour démarrer l'interface utilisateur.
   * *Le frontend se lancera sur le port de développement `5173` (http://localhost:5173).*
3. Ouvrez votre navigateur et accédez à l'adresse suivante : **[http://localhost:5173/](http://localhost:5173/)**

---

## 🔑 Identifiants de Test

L'application est livrée avec des données d'initialisation automatiques (grâce au composant `DataInitializer` du backend) et une base de données pré-remplie. Vous pouvez vous connecter immédiatement avec les comptes suivants :

| Rôle | Nom d'utilisateur (Username) | Mot de passe (Password) |
|---|---|---|
| **Administrateur** | `admin` | `admin` |
| **Utilisateur standard** | Vous pouvez créer un compte instantanément via le bouton **"S'inscrire"** de l'interface graphique. |
