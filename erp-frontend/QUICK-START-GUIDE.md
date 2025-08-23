# 🚀 Quick Start Guide - ERP Admin System

## 📋 Prerequisites
- Backend server running on port 8000
- Frontend server running on port 3000
- MySQL database with sample data

## 🔑 Login Credentials
**Default Admin Account:**
- **Email:** `admin@erp.com`
- **Password:** `admin123`

## 🎯 How to See Database Data

### Step 1: Start the Backend
```bash
cd erp-backend
php artisan serve --host=127.0.0.1 --port=8000
```

### Step 2: Start the Frontend
```bash
cd erp-frontend
npm run dev
```

### Step 3: Access the Application
1. Open your browser and go to `http://localhost:3000`
2. You'll be redirected to the login page
3. **Use the pre-filled credentials:**
   - Email: `admin@erp.com`
   - Password: `admin123`
4. Click "Se connecter" (Login)

### Step 4: Explore the Data
After login, you'll see:
- **Dashboard:** Overview with metrics
- **Produits:** 17 products in the database
- **Clients:** 18 clients in the database  
- **Factures:** 8 invoices in the database
- **Commandes:** 42 orders in the database
- **Paiements:** 27 payments in the database

## 🔧 What Was Fixed

✅ **API Routing Issue:** Fixed duplicate "api" in URLs  
✅ **JWT Authentication:** Properly configured for Laravel 11  
✅ **Infinite Loop:** Fixed recursive function call in Sidebar  
✅ **Hardcoded URLs:** Replaced with proper API functions  
✅ **Login Flow:** Pre-filled demo credentials for easy access  

## 🐛 Troubleshooting

**If you see "0 clients/products/etc":**
1. Make sure you're logged in
2. Check that the backend is running on port 8000
3. Verify the database has data (run seeders if needed)

**If you get authentication errors:**
1. Clear browser storage/localStorage
2. Try logging in again with the demo credentials
3. Check that JWT is properly configured

## 📊 Database Status
- ✅ Users: 2 (including admin)
- ✅ Products: 17
- ✅ Clients: 18  
- ✅ Orders: 42
- ✅ Invoices: 8
- ✅ Payments: 27

## 🎉 You're All Set!
The system is now working correctly. All pages will show real data from the database once you're authenticated.
