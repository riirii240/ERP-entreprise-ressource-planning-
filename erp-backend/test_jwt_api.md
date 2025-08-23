# Test de l'API JWT ERP

## Base URL
http://localhost:8000/api

## Test de l'authentification

### 1. Test de connexion avec l'utilisateur admin
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

**Résultat attendu :**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer",
  "expires_in": 3600,
  "user": {
    "id": 1,
    "name": "Admin",
    "email": "admin@example.com"
  }
}
```

### 2. Test de récupération du profil utilisateur
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

### 3. Test de déconnexion
```bash
curl -X POST http://localhost:8000/api/logout \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

## Test des ressources protégées

### 1. Test de création d'un produit
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ordinateur portable",
    "sku": "LAPTOP001",
    "price": 999.99,
    "quantity": 10,
    "category": "Informatique",
    "description": "Ordinateur portable performant",
    "active": true
  }'
```

### 2. Test de création d'un client
```bash
curl -X POST http://localhost:8000/api/clients \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean.dupont@email.com",
    "telephone": "0123456789",
    "adresse": "123 Rue de la Paix",
    "ville": "Paris",
    "pays": "France"
  }'
```

## Test des erreurs

### 1. Test sans token (doit retourner 401)
```bash
curl -X GET http://localhost:8000/api/me
```

### 2. Test avec token invalide (doit retourner 401)
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer token_invalide"
```

## Vérification de la base de données

L'utilisateur admin a été créé avec :
- **Email :** admin@example.com
- **Mot de passe :** admin123
- **Nom :** Admin

## Endpoints disponibles

### Public (sans authentification)
- `POST /api/login` - Connexion
- `POST /api/register` - Inscription

### Protégés (avec token JWT)
- `GET /api/me` - Profil utilisateur
- `POST /api/logout` - Déconnexion
- `GET /api/products` - Liste des produits
- `POST /api/products` - Créer un produit
- `GET /api/products/{id}` - Voir un produit
- `PUT /api/products/{id}` - Modifier un produit
- `DELETE /api/products/{id}` - Supprimer un produit
- `GET /api/clients` - Liste des clients
- `POST /api/clients` - Créer un client
- `GET /api/clients/{id}` - Voir un client
- `PUT /api/clients/{id}` - Modifier un client
- `DELETE /api/clients/{id}` - Supprimer un client
