# 🚀 ERP Admin System

A comprehensive Enterprise Resource Planning (ERP) system built with **Laravel 10** backend and **Next.js 14** frontend, featuring a modern dashboard for managing clients, products, orders, invoices, and payments.

## ✨ Features

### 🔐 Authentication & Security
- JWT-based authentication system
- Protected routes and middleware
- User role management
- Secure API endpoints

### 📊 Dashboard & Analytics
- Real-time metrics and KPIs
- Sales performance tracking
- Inventory management
- Financial overview
- Trend analysis and charts

### 👥 Client Management
- Client database with contact information
- Client history and interactions
- Search and filter capabilities
- Export functionality

### 📦 Product Management
- Product catalog with categories
- Stock level monitoring
- Price management
- Product images and descriptions

### 🛒 Order Management
- Order creation and tracking
- Order status management
- Order history
- Invoice generation

### 💰 Financial Management
- Invoice generation and management
- Payment tracking
- Financial reporting
- Revenue analytics

## 🏗️ Architecture

```
erp-admin/
├── erp-backend/          # Laravel 10 API Backend
│   ├── app/
│   │   ├── Http/Controllers/  # API Controllers
│   │   ├── Models/            # Eloquent Models
│   │   └── Console/Commands/  # Artisan Commands
│   ├── database/
│   │   ├── migrations/        # Database Schema
│   │   └── seeders/          # Sample Data
│   └── routes/api.php         # API Routes
└── erp-frontend/         # Next.js 14 Frontend
    ├── app/               # App Router
    ├── components/        # Reusable Components
    ├── contexts/          # React Contexts
    └── src/lib/           # Utilities & API
```

## 🛠️ Tech Stack

### Backend
- **Laravel 10** - PHP Framework
- **MySQL** - Database (configurable for SQLite)
- **JWT** - Authentication
- **Eloquent ORM** - Database operations
- **Artisan** - Command line tools

### Frontend
- **Next.js 14** - React Framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI Components
- **React Context** - State management

## 🚀 Quick Start

### Prerequisites
- PHP 8.1+
- Composer
- Node.js 18+
- MySQL or SQLite
- XAMPP (for Windows)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd erp-backend
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Environment setup:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Database setup:**
   ```bash
   # For MySQL (recommended)
   php artisan migrate --seed
   
   # Or use the provided batch files
   setup-mysql.bat
   ```

5. **Start the server:**
   ```bash
   php artisan serve
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd erp-frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Environment setup:**
   ```bash
   cp env.local.example .env.local
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

### Quick Start Scripts

For Windows users, use the provided batch files:

```bash
# Start both servers
START-BOTH-SERVERS.bat

# Start backend only
START-ERP-MYSQL.bat

# Start frontend only
START-ERP-SIDEBAR.bat
```

## 📱 Available Pages

- **Dashboard** - `/dashboard` - Main overview and metrics
- **Clients** - `/clients` - Client management
- **Products** - `/produits` - Product catalog
- **Orders** - `/commandes` - Order management
- **Invoices** - `/factures` - Invoice system
- **Payments** - `/paiements` - Payment tracking
- **Reports** - `/rapports` - Analytics and reports
- **Settings** - `/parametres` - System configuration

## 🔧 Configuration

### Database Configuration
The system supports both MySQL and SQLite:

- **MySQL** (Recommended for production)
- **SQLite** (Good for development/testing)

### API Endpoints
All API endpoints are prefixed with `/api` and include:
- Authentication: `/api/auth/*`
- Resources: `/api/products`, `/api/clients`, etc.
- Metrics: `/api/metrics/*`

## 📊 Sample Data

The system comes with pre-configured sample data:
- Sample products with categories
- Demo clients
- Sample orders and invoices
- Test payments

Run the seeders to populate your database:
```bash
php artisan db:seed
```

## 🧪 Testing

### API Testing
Use the provided test files:
- `test_api.md` - General API testing
- `test_jwt_api.md` - Authentication testing
- `test_resources_api.md` - Resource endpoints testing

### Frontend Testing
```bash
npm run test
```

## 📁 Project Structure

```
erp-backend/
├── app/
│   ├── Http/Controllers/  # API Controllers
│   ├── Models/            # Database Models
│   └── Console/Commands/  # Artisan Commands
├── database/
│   ├── migrations/        # Database Schema
│   └── seeders/          # Data Seeders
├── routes/                # API Routes
└── config/                # Configuration Files

erp-frontend/
├── app/                   # Next.js App Router
├── components/            # React Components
├── contexts/              # React Contexts
├── src/lib/               # Utilities & API
└── public/                # Static Assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting guides in the project
2. Review the error logs
3. Check the `DIAGNOSTIC-ERREUR.md` file
4. Open an issue on GitHub

## 🎯 Roadmap

- [ ] Multi-language support
- [ ] Advanced reporting
- [ ] Mobile app
- [ ] API rate limiting
- [ ] Advanced user roles
- [ ] Integration with external services

---

**Built with ❤️ using Laravel and Next.js**
