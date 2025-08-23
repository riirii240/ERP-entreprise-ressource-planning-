# 🔍 Guide de Diagnostic - Erreur Console Error

## 🚨 **Erreur Actuelle Identifiée**

### **Symptôme**
- ❌ **Console Error:** `[object Event]`
- ❌ **Frontend principal:** Affiche "1 Issue"
- ✅ **Backend Laravel:** Fonctionne parfaitement (port 8000)
- ✅ **Frontend Next.js:** Démarré sur le port 3001

### **Cause Probable**
L'erreur `[object Event]` indique un problème avec la gestion des événements dans le code React, probablement lié à :
- Gestion incorrecte des événements de formulaire
- Problème avec les composants d'export
- Erreur dans la logique d'authentification côté client

## 🧪 **Tests de Diagnostic**

### **1. Test de l'API Backend**
```bash
# Vérifiez que le backend fonctionne
curl http://localhost:8000/api/metrics
# ou ouvrez http://localhost:8000/api/metrics dans votre navigateur
```

### **2. Test des Pages de Test**
Ouvrez ces URLs dans l'ordre :
1. **http://localhost:3001/test-simple.html** - Test de l'API
2. **http://localhost:3001/test-auth.html** - Test de l'authentification

### **3. Diagnostic du Frontend Principal**
1. Ouvrez **http://localhost:3001**
2. Appuyez sur **F12** pour ouvrir les outils de développement
3. Allez dans l'onglet **Console**
4. Notez **toutes les erreurs** affichées

## 🔧 **Solutions par Type d'Erreur**

### **Erreur: "localStorage is not defined"**
**Cause:** Rendu côté serveur (SSR) tentant d'accéder à localStorage
**Solution:** Vérification côté client ajoutée ✅

### **Erreur: "getToken is not defined"**
**Cause:** Composants utilisant l'ancienne API
**Solution:** Tous les composants mis à jour ✅

### **Erreur: "[object Event]"**
**Cause:** Gestion incorrecte des événements
**Solution:** À diagnostiquer dans la console

### **Erreur: "500 Internal Server Error"**
**Cause:** Erreur côté serveur Next.js
**Solution:** Vérifier la console et les logs

## 📋 **Checklist de Diagnostic**

- [ ] **Backend Laravel** fonctionne sur le port 8000
- [ ] **Frontend Next.js** fonctionne sur le port 3001
- [ ] **Pages de test** s'ouvrent sans erreur
- [ ] **Console du navigateur** consultée (F12)
- [ ] **Erreurs spécifiques** identifiées et notées
- [ ] **Logs Next.js** vérifiés dans le terminal

## 🎯 **Actions Immédiates**

### **1. Test des Pages de Test**
```bash
# Ouvrez ces URLs dans l'ordre
http://localhost:3001/test-simple.html
http://localhost:3001/test-auth.html
```

### **2. Diagnostic du Frontend Principal**
```bash
# Ouvrez cette URL
http://localhost:3001
# Puis appuyez sur F12 et regardez la Console
```

### **3. Vérification des Logs**
Dans le terminal du frontend, regardez s'il y a des erreurs lors du chargement des pages.

## 🐛 **Erreurs Courantes et Solutions**

### **Erreur de Port**
- **Symptôme:** "Port 3000 is in use, trying 3001 instead"
- **Solution:** Utilisez le port 3001 dans vos URLs

### **Erreur CORS**
- **Symptôme:** Erreur de requête cross-origin
- **Solution:** Backend configuré pour accepter localhost:3001

### **Erreur d'Authentification**
- **Symptôme:** "Non authentifié" ou erreur 401
- **Solution:** Connectez-vous d'abord avec test-auth.html

## 📞 **Support et Débogage**

### **Si les Pages de Test Fonctionnent**
- L'API backend est OK
- L'authentification JWT fonctionne
- Le problème est dans le frontend principal

### **Si les Pages de Test Ne Fonctionnent Pas**
- Problème avec l'API backend
- Problème de configuration
- Vérifiez les logs Laravel

### **Si le Frontend Principal Affiche des Erreurs**
- Ouvrez la console (F12)
- Notez les erreurs exactes
- Vérifiez les composants défaillants

## 🎉 **Objectif**

**Identifier et corriger l'erreur `[object Event]` pour que le frontend principal fonctionne parfaitement avec :**
- ✅ Toutes les opérations CRUD
- ✅ Boutons d'export (CSV, Excel, PDF, Word)
- ✅ Authentification JWT
- ✅ Interface utilisateur complète

---

**💡 Commencez par tester les pages de test pour isoler le problème !**
