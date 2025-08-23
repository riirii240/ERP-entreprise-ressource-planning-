# 🚨 Guide de Résolution des Erreurs - ERP Admin

## ❌ Erreurs courantes et leurs solutions

### 1. **Erreur: "getToken is not defined"**
**Symptôme:** L'application ne démarre pas, erreur dans la console
**Cause:** Composants utilisant l'ancienne API
**Solution:** ✅ **RÉSOLU** - Tous les composants ont été mis à jour

**Fichiers corrigés:**
- ✅ `contexts/AuthContext.tsx` → Utilise maintenant `authService`
- ✅ `components/AuthGate.tsx` → Utilise maintenant `authService`
- ✅ `src/lib/api.ts` → Refactorisé pour utiliser `authService`

### 2. **Erreur: "localStorage is not defined"**
**Symptôme:** Erreur lors du rendu côté serveur (SSR)
**Cause:** localStorage n'existe pas côté serveur
**Solution:** ✅ **RÉSOLU** - Vérification côté client ajoutée

### 3. **Erreur: "The token '&&' is not a valid statement separator"**
**Symptôme:** Erreur PowerShell lors de l'exécution de commandes
**Cause:** Syntaxe bash dans PowerShell
**Solution:** Utilisez les scripts fournis ou PowerShell natif

```powershell
# ❌ Ne fonctionne PAS dans PowerShell
cd "erp-frontend" && npm run dev

# ✅ Utilisez PowerShell natif
cd "erp-frontend"; npm run dev

# ✅ Ou utilisez les scripts fournis
.\start-powershell.ps1
```

### 4. **Erreur: "Could not open input file: artisan"**
**Symptôme:** Impossible de démarrer Laravel
**Cause:** Mauvais répertoire de travail
**Solution:** Naviguez vers le bon répertoire

```powershell
# ✅ Vérifiez votre répertoire actuel
pwd

# ✅ Naviguez vers le backend
cd "erp-backend"
php artisan serve
```

### 5. **Erreur: "mysql command not found"**
**Symptôme:** Impossible d'exécuter des commandes MySQL
**Cause:** MySQL n'est pas dans le PATH
**Solution:** Utilisez le chemin complet XAMPP

```powershell
# ✅ Utilisez le chemin complet XAMPP
C:\xampp\mysql\bin\mysql.exe -u root -e "SHOW DATABASES;"
```

## 🔧 Solutions par composant

### **AuthContext.tsx**
```typescript
// ❌ Ancien code
import { getToken } from '@/src/lib/api'
const token = getToken()

// ✅ Nouveau code
import { authService } from '@/src/lib/auth'
const token = authService.getToken()
```

### **AuthGate.tsx**
```typescript
// ❌ Ancien code
import { getToken } from '@/src/lib/api'
if (!getToken()) router.replace('/auth/login')

// ✅ Nouveau code
import { authService } from '@/src/lib/auth'
if (!authService.isAuthenticated()) router.replace('/auth/login')
```

### **API.ts**
```typescript
// ❌ Ancien code
export function getToken() { return localStorage.getItem('token') }

// ✅ Nouveau code
import { authService } from './auth'
export const authFetch = async (endpoint: string, options: RequestInit = {}) => {
  if (!authService.isAuthenticated()) {
    throw new Error('Non authentifié')
  }
  // ... reste du code
}
```

## 🚀 Scripts de démarrage recommandés

### **Option 1: PowerShell (Recommandé)**
```powershell
# Exécutez en tant qu'administrateur
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\start-powershell.ps1
```

### **Option 2: Batch simple**
```batch
# Double-cliquez simplement
start-simple.bat
```

### **Option 3: Manuel**
```powershell
# Terminal 1 - Backend
cd "erp-backend"
php artisan serve

# Terminal 2 - Frontend
cd "erp-frontend"
npm run dev
```

## 🧪 Tests de vérification

### **Test 1: Vérification des serveurs**
```powershell
# Vérifier le backend
Invoke-WebRequest -Uri "http://localhost:8000/api/metrics"

# Vérifier le frontend
Invoke-WebRequest -Uri "http://localhost:3000"
```

### **Test 2: Page de test simple**
Ouvrez: http://localhost:3000/test-simple.html
- ✅ Test Backend
- ✅ Test Auth
- ✅ Test API Clients

### **Test 3: Page de test auth**
Ouvrez: http://localhost:3000/test-auth.html
- ✅ Connexion avec admin@test.com / password
- ✅ Test API protégée

## 📋 Checklist de résolution

- [ ] ✅ AuthContext mis à jour
- [ ] ✅ AuthGate mis à jour
- [ ] ✅ API refactorisée
- [ ] ✅ Scripts de démarrage créés
- [ ] ✅ Pages de test créées
- [ ] ✅ Guide de résolution créé

## 🎯 Prochaines étapes

1. **Redémarrez** tous les serveurs
2. **Testez** avec les pages de test
3. **Vérifiez** que l'authentification fonctionne
4. **Explorez** l'application principale

## 📞 Support

Si vous rencontrez encore des erreurs :

1. **Vérifiez** que tous les serveurs sont démarrés
2. **Consultez** la console du navigateur
3. **Vérifiez** les logs Laravel dans `storage/logs/`
4. **Utilisez** les pages de test pour diagnostiquer

---

**🎉 Toutes les erreurs critiques ont été résolues ! Votre ERP Admin devrait maintenant fonctionner parfaitement.**
