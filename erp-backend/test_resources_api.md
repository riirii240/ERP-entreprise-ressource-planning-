# Test des ressources Products et Clients

## Base URL
http://127.0.0.1:8000/api

## Prérequis
1. Se connecter pour obtenir un token JWT
2. Utiliser le token dans l'en-tête Authorization

## 1. Authentification
```bash
# Connexion pour obtenir le token
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

## 2. Test des produits

### Créer un produit
```bash
curl -X POST http://127.0.0.1:8000/api/products \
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

### Lister tous les produits
```bash
curl -X GET http://127.0.0.1:8000/api/products \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

### Voir un produit spécifique
```bash
curl -X GET http://127.0.0.1:8000/api/products/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

### Mettre à jour un produit
```bash
curl -X PUT http://127.0.0.1:8000/api/products/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 899.99,
    "quantity": 8
  }'
```

### Supprimer un produit
```bash
curl -X DELETE http://127.0.0.1:8000/api/products/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

## 3. Test des clients

### Créer un client
```bash
curl -X POST http://127.0.0.1:8000/api/clients \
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

### Lister tous les clients
```bash
curl -X GET http://127.0.0.1:8000/api/clients \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

### Voir un client spécifique
```bash
curl -X GET http://127.0.0.1:8000/api/clients/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

### Mettre à jour un client
```bash
curl -X PUT http://127.0.0.1:8000/api/clients/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{
    "telephone": "0987654321",
    "ville": "Lyon"
  }'
```

### Supprimer un client
```bash
curl -X DELETE http://127.0.0.1:8000/api/clients/1 \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

## 4. Tests de validation

### Test de validation produit (SKU dupliqué)
```bash
curl -X POST http://127.0.0.1:8000/api/products \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Autre produit",
    "sku": "LAPTOP001",
    "price": 500.00,
    "quantity": 5
  }'
```

### Test de validation client (email dupliqué)
```bash
curl -X POST http://127.0.0.1:8000/api/clients \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI" \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Martin",
    "email": "jean.dupont@email.com"
  }'
```

## 5. Structure des données

### Produit
```json
{
  "id": 1,
  "name": "Ordinateur portable",
  "sku": "LAPTOP001",
  "price": "999.99",
  "quantity": 10,
  "category": "Informatique",
  "description": "Ordinateur portable performant",
  "active": true,
  "created_at": "2024-01-01T00:00:00.000000Z",
  "updated_at": "2024-01-01T00:00:00.000000Z"
}
```

### Client
```json
{
  "id": 1,
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@email.com",
  "telephone": "0123456789",
  "adresse": "123 Rue de la Paix",
  "ville": "Paris",
  "pays": "France",
  "created_at": "2024-01-01T00:00:00.000000Z",
  "updated_at": "2024-01-01T00:00:00.000000Z"
}
```

## 6. Endpoints disponibles

### Produits
- `GET /api/products` - Liste des produits
- `POST /api/products` - Créer un produit
- `GET /api/products/{id}` - Voir un produit
- `PUT /api/products/{id}` - Modifier un produit
- `DELETE /api/products/{id}` - Supprimer un produit

### Clients
- `GET /api/clients` - Liste des clients
- `POST /api/clients` - Créer un client
- `GET /api/clients/{id}` - Voir un client
- `PUT /api/clients/{id}` - Modifier un client
- `DELETE /api/clients/{id}` - Supprimer un client
