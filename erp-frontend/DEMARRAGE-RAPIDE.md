# 🚀 Guide de Démarrage Rapide - ERP Admin

## ⚡ Démarrage en 3 étapes

### 1️⃣ **Démarrer les serveurs**
```bash
# Option A: Script automatique (Recommandé)
double-cliquez sur start-simple.bat

# Option B: PowerShell
.\start-test.ps1

# Option C: Manuel
# Terminal 1 - Backend
cd erp-backend
php artisan serve

# Terminal 2 - Frontend  
cd erp-frontend
npm run dev
```

### 2️⃣ **Tester l'API**
Ouvrez dans votre navigateur :
- **Test simple:** http://localhost:3000/test-simple.html
- **Test complet:** http://localhost:3000/test-auth.html

### 3️⃣ **Accéder à l'application**
- **Frontend principal:** http://localhost:3000
- **Connexion:** http://localhost:3000/auth/login

## 🔐 Identifiants de test
- **Email:** `admin@test.com`
- **Mot de passe:** `password`

## ✅ Vérification du bon fonctionnement

### Backend Laravel (Port 8000)
- ✅ Serveur démarré
- ✅ Base de données connectée
- ✅ API accessible sur `/api/*`

### Frontend Next.js (Port 3000)
- ✅ Serveur de développement démarré
- ✅ Pages accessibles
- ✅ Authentification fonctionnelle

## 🧪 Tests recommandés

1. **Test Backend** → Vérifier que l'API répond
2. **Test Auth** → Se connecter avec les identifiants
3. **Test API Clients** → Vérifier les opérations CRUD
4. **Ouvrir Frontend** → Tester l'interface utilisateur

## 🐛 Résolution des problèmes

### Erreur "getToken is not defined"
- ✅ **Résolu** - AuthContext mis à jour pour utiliser authService

### Erreur 422
- Vérifiez que vous êtes connecté
- Vérifiez que le serveur Laravel fonctionne

### Problème de ports
- **8000** → Backend Laravel
- **3000** → Frontend Next.js
- **3306** → MySQL (XAMPP)

## 📱 URLs importantes

| Service | URL | Statut |
|---------|-----|--------|
| **Frontend** | http://localhost:3000 | ✅ Principal |
| **Backend API** | http://localhost:8000/api | ✅ API |
| **Test Simple** | http://localhost:3000/test-simple.html | ✅ Test |
| **Test Auth** | http://localhost:3000/test-auth.html | ✅ Auth |
| **Connexion** | http://localhost:3000/auth/login | ✅ Login |

## 🎯 Prochaines étapes

1. **Testez l'authentification** avec la page de test
2. **Connectez-vous** à l'application principale
3. **Explorez les modules** (Clients, Produits, etc.)
4. **Testez les opérations CRUD** (Ajouter, Modifier, Supprimer)
5. **Testez les exports** (CSV, Excel, PDF, Word)

---

**🎉 Votre ERP Admin est maintenant prêt à être utilisé !**

> 💡 **Conseil:** Commencez par tester avec `test-simple.html` pour vérifier que tout fonctionne avant d'utiliser l'application principale.
