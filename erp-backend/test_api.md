# ERP Admin API Testing Guide

## Setup
1. Ensure MySQL is running and configured in `.env`
2. Run migrations: `php artisan migrate`
3. Run seeder: `php artisan db:seed`
4. Start server: `php artisan serve`

## Test Credentials
- Email: `admin@example.com`
- Password: `admin123`

## API Endpoints

### Public Endpoints (No Authentication Required)

#### 1. Register User
```bash
POST /api/register
Content-Type: application/json

{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
}
```

#### 2. Login
```bash
POST /api/login
Content-Type: application/json

{
    "email": "admin@example.com",
    "password": "admin123"
}
```

### Protected Endpoints (Require JWT Token)

Add header: `Authorization: Bearer {token}`

#### 3. Get User Profile
```bash
GET /api/me
Authorization: Bearer {token}
```

#### 4. Logout
```bash
POST /api/logout
Authorization: Bearer {token}
```

#### 5. Products
```bash
# List all products
GET /api/products

# Create product
POST /api/products
{
    "name": "Test Product",
    "sku": "TEST-001",
    "price": 99.99,
    "quantity": 10,
    "category": "Test",
    "description": "Test description",
    "active": true
}

# Get product
GET /api/products/{id}

# Update product
PUT /api/products/{id}
{
    "name": "Updated Product"
}

# Delete product
DELETE /api/products/{id}
```

#### 6. Clients
```bash
# List all clients
GET /api/clients

# Create client
POST /api/clients
{
    "nom": "Doe",
    "prenom": "John",
    "email": "john.doe@email.com",
    "telephone": "+1 555 123 4567",
    "adresse": "123 Main St",
    "ville": "New York",
    "pays": "USA"
}
```

#### 7. Orders
```bash
# List all orders
GET /api/orders

# Create order
POST /api/orders
{
    "client_id": 1,
    "date_commande": "2024-01-15",
    "statut": "en_attente",
    "items": [
        {
            "product_id": 1,
            "quantite": 2,
            "prix_unitaire": 99.99
        }
    ]
}
```

#### 8. Invoices
```bash
# List all invoices
GET /api/invoices

# Create invoice
POST /api/invoices
{
    "order_id": 1,
    "date_facture": "2024-01-15",
    "statut": "brouillon"
}
```

#### 9. Payments
```bash
# List all payments
GET /api/payments

# Create payment
POST /api/payments
{
    "invoice_id": 1,
    "montant": 199.98,
    "mode": "carte",
    "date_paiement": "2024-01-15",
    "statut": "confirme"
}
```

#### 10. Metrics
```bash
# Get business metrics
GET /api/metrics
```

## Testing with cURL

### 1. Login and get token
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### 2. Use token for protected endpoints
```bash
curl -X GET http://localhost:8000/api/products \
  -H "Authorization: Bearer {YOUR_TOKEN_HERE}"
```

## Business Rules Tested

1. **Order Creation**: Automatically calculates totals from items
2. **Invoice Generation**: Creates unique invoice numbers (INV-YYYYMM-XXXX)
3. **Payment Processing**: Updates invoice status based on payment amounts
4. **Metrics**: Provides business intelligence data

## Sample Data
The seeder creates:
- Admin user: admin@example.com / admin123
- 3 sample products (Laptop, iPhone, Office Chair)
- 3 sample clients (Dupont, Smith, Müller)
