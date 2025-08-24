# 🚀 Guide de Configuration GitHub pour ERP Pro

## 📋 Étapes pour Mettre le Projet sur GitHub

### **1. Créer un Nouveau Repository sur GitHub**

1. **Aller sur GitHub.com** et se connecter
2. **Cliquer sur le bouton "+"** en haut à droite
3. **Sélectionner "New repository"**
4. **Remplir les informations :**
   - **Repository name** : `erp-pro`
   - **Description** : `Système de gestion d'entreprise complet avec Next.js 15 et Laravel 10`
   - **Visibility** : Choisir Public ou Private
   - **Ne PAS cocher** "Add a README file" (nous l'avons déjà)
   - **Ne PAS cocher** "Add .gitignore" (nous l'avons déjà)
   - **Ne PAS cocher** "Choose a license" (nous l'avons déjà)
5. **Cliquer sur "Create repository"**

### **2. Connecter le Repository Local à GitHub**

```bash
# Dans le dossier racine du projet (erp admin)
git remote add origin https://github.com/VOTRE_USERNAME/erp-pro.git
```

**Remplacez `VOTRE_USERNAME` par votre nom d'utilisateur GitHub**

### **3. Pousser le Code vers GitHub**

```bash
# Pousser la branche principale
git push -u origin master

# Ou si vous utilisez 'main' comme branche par défaut
git branch -M main
git push -u origin main
```

### **4. Vérifier la Configuration**

```bash
# Vérifier que le remote est bien configuré
git remote -v

# Devrait afficher :
# origin  https://github.com/VOTRE_USERNAME/erp-pro.git (fetch)
# origin  https://github.com/VOTRE_USERNAME/erp-pro.git (push)
```

## 🔧 Configuration Avancée

### **Branches de Développement**

```bash
# Créer une branche de développement
git checkout -b develop

# Pousser la branche develop
git push -u origin develop

# Créer une branche pour une nouvelle fonctionnalité
git checkout -b feature/nouvelle-fonctionnalite
```

### **Protection des Branches**

1. **Aller dans Settings > Branches**
2. **Cliquer sur "Add rule"**
3. **Configurer :**
   - **Branch name pattern** : `master` ou `main`
   - **Require a pull request before merging** : ✅
   - **Require status checks to pass before merging** : ✅
   - **Require branches to be up to date before merging** : ✅

## 📊 GitHub Actions (Optionnel)

### **Créer un Workflow CI/CD**

Créer le fichier `.github/workflows/ci.yml` :

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test-backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Setup PHP
      uses: shivammathur/setup-php@v2
      with:
        php-version: '8.1'
    - name: Install Dependencies
      run: |
        cd erp-backend
        composer install
    - name: Run Tests
      run: |
        cd erp-backend
        php artisan test

  test-frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    - name: Install Dependencies
      run: |
        cd erp-frontend
        npm install
    - name: Run Tests
      run: |
        cd erp-frontend
        npm run test
    - name: Build
      run: |
        cd erp-frontend
        npm run build
```

## 🌟 Personnalisation du Repository

### **1. Ajouter des Topics**

Dans les paramètres du repository, ajouter des topics :
- `erp`
- `nextjs`
- `laravel`
- `typescript`
- `mysql`
- `business-management`
- `real-time-notifications`

### **2. Description du Repository**

```
🚀 ERP Pro - Système de gestion d'entreprise complet

Un système ERP moderne développé avec Next.js 15 et Laravel 10, incluant :
• Gestion des produits, clients, commandes, factures
• Système de notifications en temps réel
• Interface moderne et responsive
• API RESTful performante
• Base de données MySQL optimisée

🛠️ Tech Stack: Next.js 15, TypeScript, Tailwind CSS, Laravel 10, MySQL
🔔 Fonctionnalités: Notifications temps réel, Dashboard interactif, Gestion complète
📱 Interface: Design moderne, Responsive, Accessible
```

### **3. Badges et Statuts**

Ajouter dans le README.md :

```markdown
[![Build Status](https://github.com/VOTRE_USERNAME/erp-pro/workflows/CI/badge.svg)](https://github.com/VOTRE_USERNAME/erp-pro/actions)
[![GitHub stars](https://img.shields.io/github/stars/VOTRE_USERNAME/erp-pro?style=social)](https://github.com/VOTRE_USERNAME/erp-pro)
[![GitHub forks](https://img.shields.io/github/forks/VOTRE_USERNAME/erp-pro?style=social)](https://github.com/VOTRE_USERNAME/erp-pro)
[![GitHub issues](https://img.shields.io/github/issues/VOTRE_USERNAME/erp-pro)](https://github.com/VOTRE_USERNAME/erp-pro)
```

## 📝 Commandes Git Utiles

### **Gestion des Branches**

```bash
# Voir toutes les branches
git branch -a

# Changer de branche
git checkout nom-de-la-branche

# Créer et changer de branche
git checkout -b nouvelle-branche

# Supprimer une branche locale
git branch -d nom-de-la-branche

# Supprimer une branche distante
git push origin --delete nom-de-la-branche
```

### **Gestion des Commits**

```bash
# Voir l'historique des commits
git log --oneline

# Annuler le dernier commit (garder les changements)
git reset --soft HEAD~1

# Annuler le dernier commit (perdre les changements)
git reset --hard HEAD~1

# Modifier le message du dernier commit
git commit --amend -m "Nouveau message"
```

### **Synchronisation**

```bash
# Récupérer les dernières modifications
git pull origin main

# Pousser les modifications
git push origin main

# Forcer la poussée (attention !)
git push --force origin main
```

## 🚨 Résolution de Problèmes

### **Erreur de Permission**

```bash
# Si vous avez une erreur de permission
git remote set-url origin https://VOTRE_USERNAME@github.com/VOTRE_USERNAME/erp-pro.git
```

### **Conflit de Merge**

```bash
# En cas de conflit
git status
# Résoudre les conflits manuellement
git add .
git commit -m "Résolution des conflits"
git push origin main
```

### **Reset Complet**

```bash
# En cas de problème majeur
git fetch origin
git reset --hard origin/main
```

## 🎯 Prochaines Étapes

1. **✅ Créer le repository sur GitHub**
2. **✅ Connecter le repository local**
3. **✅ Pousser le code initial**
4. **🔲 Configurer les branches de protection**
5. **🔲 Ajouter des GitHub Actions (optionnel)**
6. **🔲 Personnaliser la description et les topics**
7. **🔲 Inviter des collaborateurs (optionnel)**

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez la configuration Git** : `git config --list`
2. **Vérifiez les remotes** : `git remote -v`
3. **Consultez la documentation GitHub** : [docs.github.com](https://docs.github.com)
4. **Ouvrez une issue** sur le repository

---

**🎉 Félicitations ! Votre projet ERP Pro est maintenant prêt à être partagé sur GitHub !**
