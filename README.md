# 🚀 ERP Pro - Système de Gestion d'Entreprise Complet

[![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Laravel](https://img.shields.io/badge/Laravel-10.x-red)](https://laravel.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 📋 Table des Matières

- [🎯 Vue d'ensemble](#-vue-densemble)
- [✨ Fonctionnalités](#-fonctionnalités)
- [🏗️ Architecture](#️-architecture)
- [🚀 Installation Rapide](#-installation-rapide)
- [📱 Captures d'écran](#-captures-décran)
- [🔔 Système de Notifications](#-système-de-notifications)
- [📊 API Endpoints](#-api-endpoints)
- [🛠️ Technologies](#️-technologies)
- [📁 Structure du Projet](#-structure-du-projet)
- [🤝 Contribution](#-contribution)
- [📄 Licence](#-licence)

## 🎯 Vue d'ensemble

**ERP Pro** est un système de gestion d'entreprise complet et moderne, développé avec **Next.js 15** et **Laravel 10**. Il offre une interface utilisateur intuitive et des fonctionnalités avancées pour gérer tous les aspects de votre entreprise.

### 🌟 Points Forts

- **Interface moderne** avec design responsive
- **Système de notifications en temps réel** 🔔
- **Gestion complète** des produits, clients, commandes, factures
- **Tableaux de bord** avec métriques en temps réel
- **Système d'authentification** sécurisé avec JWT
- **API RESTful** performante
- **Base de données MySQL** optimisée

## ✨ Fonctionnalités

### 📊 **Gestion des Produits**
- Catalogue de produits complet
- Gestion des stocks en temps réel
- Alertes de stock faible automatiques
- Images et descriptions détaillées
- Catégorisation et filtres avancés

### 👥 **Gestion des Clients**
- Base de données clients complète
- Historique des commandes
- Informations de contact détaillées
- Système de notes et commentaires
- Segmentation des clients

### 🛒 **Gestion des Commandes**
- Création et suivi des commandes
- Statuts en temps réel
- Calcul automatique des totaux
- Gestion des délais de livraison
- Export des données

### 📄 **Gestion des Factures**
- Génération automatique des factures
- Suivi des paiements
- Alertes de factures en retard
- Templates personnalisables
- Intégration comptable

### 💳 **Gestion des Paiements**
- Suivi des transactions
- Historique des paiements
- Rapports de trésorerie
- Intégration bancaire
- Sécurisation des données

### 📈 **Tableaux de Bord**
- Métriques en temps réel
- Graphiques interactifs
- Analyses de performance
- Rapports personnalisables
- Export des données

### 🔔 **Système de Notifications**
- **Notifications en temps réel** toutes les 10 secondes
- **Détection automatique** des événements système
- **Alertes intelligentes** (stock faible, factures en retard)
- **Interface moderne** avec compteurs dynamiques
- **Gestion complète** des notifications

## 🏗️ Architecture

### **Frontend (Next.js 15)**
```
erp-frontend/
├── app/                    # App Router Next.js 15
├── components/             # Composants React réutilisables
├── contexts/               # Contextes React (Auth, Theme, Notifications)
├── src/lib/                # Services et utilitaires
├── styles/                 # Fichiers CSS et Tailwind
└── public/                 # Assets statiques
```

### **Backend (Laravel 10)**
```
erp-backend/
├── app/
│   ├── Http/Controllers/   # Contrôleurs API
│   ├── Models/             # Modèles Eloquent
│   └── Providers/          # Fournisseurs de services
├── database/
│   ├── migrations/         # Migrations de base de données
│   └── seeders/            # Données de test
└── routes/api.php          # Routes API
```

## 🚀 Installation Rapide

### **Prérequis**
- Node.js 18+ 
- PHP 8.1+
- MySQL 8.0+
- Composer
- Git

### **1. Cloner le Repository**
```bash
git clone https://github.com/votre-username/erp-pro.git
cd erp-pro
```

### **2. Frontend (Next.js)**
```bash
cd erp-frontend
npm install
npm run dev
```
🌐 **Frontend** : `http://localhost:3000`

### **3. Backend (Laravel)**
```bash
cd erp-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```
🔌 **API** : `http://localhost:8000`

### **4. Configuration Base de Données**
```bash
# Créer la base de données MySQL
mysql -u root -p
CREATE DATABASE erp_pro;
exit

# Configurer .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=erp_pro
DB_USERNAME=root
DB_PASSWORD=votre_mot_de_passe
```

## 📱 Captures d'écran

### **Dashboard Principal**
![Dashboard](https://via.placeholder.com/800x400/2563eb/ffffff?text=Dashboard+ERP+Pro)

### **Gestion des Produits**
![Produits](https://via.placeholder.com/800x400/059669/ffffff?text=Gestion+des+Produits)

### **Système de Notifications**
![Notifications](https://via.placeholder.com/800x400/dc2626/ffffff?text=Système+de+Notifications)

## 🔔 Système de Notifications

### **Fonctionnalités Avancées**
- **Surveillance automatique** toutes les 10 secondes
- **Détection intelligente** des événements système
- **Notifications contextuelles** avec actions directes
- **Priorisation automatique** (Haute, Moyenne, Basse)
- **Interface temps réel** sans rechargement

### **Types de Notifications**
- 🛒 **Nouvelles commandes**
- 💳 **Paiements reçus**
- 📦 **Stock faible**
- 📄 **Factures en retard**
- 👤 **Nouveaux clients**
- ⚙️ **Mises à jour système**

## 📊 API Endpoints

### **Authentification**
```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout
GET    /api/auth/user
```

### **Produits**
```
GET    /api/products
POST   /api/products
GET    /api/products/{id}
PUT    /api/products/{id}
DELETE /api/products/{id}
```

### **Clients**
```
GET    /api/clients
POST   /api/clients
GET    /api/clients/{id}
PUT    /api/clients/{id}
DELETE /api/clients/{id}
```

### **Commandes**
```
GET    /api/orders
POST   /api/orders
GET    /api/orders/{id}
PUT    /api/orders/{id}
DELETE /api/orders/{id}
```

### **Factures**
```
GET    /api/invoices
POST   /api/invoices
GET    /api/invoices/{id}
PUT    /api/invoices/{id}
DELETE /api/invoices/{id}
```

### **Paiements**
```
GET    /api/payments
POST   /api/payments
GET    /api/payments/{id}
PUT    /api/payments/{id}
DELETE /api/payments/{id}
```

## 🛠️ Technologies

### **Frontend**
- **Next.js 15** - Framework React moderne
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utilitaire
- **React Hooks** - Gestion d'état moderne
- **Lucide Icons** - Icônes vectorielles

### **Backend**
- **Laravel 10** - Framework PHP moderne
- **MySQL** - Base de données relationnelle
- **Eloquent ORM** - Gestion des données
- **JWT** - Authentification sécurisée
- **API Resources** - Transformation des données

### **Outils de Développement**
- **ESLint** - Linting du code
- **Prettier** - Formatage automatique
- **Git** - Contrôle de version
- **Composer** - Gestion des dépendances PHP
- **npm** - Gestion des dépendances Node.js

## 📁 Structure du Projet

```
erp-pro/
├── erp-frontend/           # Application Next.js
│   ├── app/                # Pages et routes
│   ├── components/         # Composants React
│   ├── contexts/           # Contextes React
│   ├── src/lib/            # Services et utilitaires
│   ├── styles/             # Fichiers CSS
│   └── public/             # Assets statiques
├── erp-backend/            # API Laravel
│   ├── app/                # Logique métier
│   ├── database/           # Migrations et seeders
│   ├── routes/             # Définition des routes
│   └── config/             # Configuration
├── docs/                   # Documentation
├── scripts/                # Scripts d'installation
└── README.md               # Ce fichier
```

## 🤝 Contribution

Nous accueillons toutes les contributions ! Voici comment participer :

### **1. Fork le projet**
### **2. Créer une branche feature**
```bash
git checkout -b feature/AmazingFeature
```
### **3. Commiter les changements**
```bash
git commit -m 'Add some AmazingFeature'
```
### **4. Pousser vers la branche**
```bash
git push origin feature/AmazingFeature
```
### **5. Ouvrir une Pull Request**

### **Directives de Contribution**
- Respecter les standards de code
- Ajouter des tests pour les nouvelles fonctionnalités
- Mettre à jour la documentation
- Suivre les conventions de commit

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- **Next.js Team** pour le framework exceptionnel
- **Laravel Team** pour l'écosystème PHP moderne
- **Tailwind CSS** pour le framework CSS utilitaire
- **Tous les contributeurs** qui participent au projet

## 📞 Support

- **Email** : support@erp-pro.com
- **Documentation** : [docs.erp-pro.com](https://docs.erp-pro.com)
- **Issues** : [GitHub Issues](https://github.com/votre-username/erp-pro/issues)
- **Discussions** : [GitHub Discussions](https://github.com/votre-username/erp-pro/discussions)

---

<div align="center">

**⭐ Si ce projet vous plaît, n'oubliez pas de le star sur GitHub ! ⭐**

**ERP Pro** - Gestion d'entreprise moderne et efficace

[![GitHub stars](https://img.shields.io/github/stars/votre-username/erp-pro?style=social)](https://github.com/votre-username/erp-pro)
[![GitHub forks](https://img.shields.io/github/forks/votre-username/erp-pro?style=social)](https://github.com/votre-username/erp-pro)
[![GitHub issues](https://img.shields.io/github/issues/votre-username/erp-pro)](https://github.com/votre-username/erp-pro)

</div>
