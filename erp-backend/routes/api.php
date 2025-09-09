<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\MetricsController;
use App\Http\Controllers\RapportsController;
use App\Http\Controllers\UserSettingsController;
use App\Http\Controllers\ResourceController;
use App\Http\Controllers\NotificationController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/


Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);


Route::middleware('jwt.auth')->group(function () {
   
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
   
    Route::apiResource('products', ProductController::class);
    Route::apiResource('clients', ClientController::class);
    Route::apiResource('orders', OrderController::class);
    Route::apiResource('invoices', InvoiceController::class);
    Route::apiResource('payments', PaymentController::class);
    
    // Notification routes
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/unread-count', [NotificationController::class, 'unreadCount']);
    Route::post('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/mark-all-read', [NotificationController::class, 'markAllAsRead']);
    Route::delete('/notifications/{id}', [NotificationController::class, 'destroy']);
    Route::get('/notifications/category/{category}', [NotificationController::class, 'byCategory']);
    Route::get('/notifications/priority/{priority}', [NotificationController::class, 'byPriority']);
    
    Route::get('/metrics', [MetricsController::class, 'index']);

    
    Route::get('/rapports', [RapportsController::class, 'getRapports']);
    
   
    Route::prefix('settings')->group(function () {
        Route::get('/', [UserSettingsController::class, 'getSettings']);
        Route::post('/profile', [UserSettingsController::class, 'updateProfile']);
        Route::post('/company', [UserSettingsController::class, 'updateCompany']);
        Route::post('/notifications', [UserSettingsController::class, 'updateNotifications']);
        Route::post('/security', [UserSettingsController::class, 'updateSecurity']);
        Route::post('/system', [UserSettingsController::class, 'updateSystem']);
        Route::post('/password', [UserSettingsController::class, 'changePassword']);
    });

    // Resource download routes
    Route::prefix('resources')->group(function () {
        Route::get('/api-documentation', [ResourceController::class, 'getApiDocumentation']);
    });
});

// Public resource routes (no authentication required)
Route::get('/public/resources/api-documentation', [ResourceController::class, 'getApiDocumentation']);
Route::get('/public/resources/user-guide', [ResourceController::class, 'downloadUserGuide']);
Route::get('/public/resources/invoice-templates', [ResourceController::class, 'downloadInvoiceTemplates']);
