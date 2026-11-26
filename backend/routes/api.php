<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\CoffeeController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - Katalog & Ensiklopedia Kopi Nusantara
|--------------------------------------------------------------------------
*/

// --- Public Endpoints ---
Route::post('/login', [AuthController::class, 'login']);

Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/coffees', [CoffeeController::class, 'index']);
Route::get('/coffees/{slug}', [CoffeeController::class, 'show']);

Route::post('/chat', [ChatController::class, 'chat']);

// --- Protected Endpoints (auth:sanctum) ---
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'me']);
    Route::get('/dashboard-stats', [DashboardController::class, 'stats']);

    // Categories CRUD
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::get('/categories/{category}', [CategoryController::class, 'show']);
    Route::put('/categories/{category}', [CategoryController::class, 'update']);
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);

    // Coffees CRUD (POST with _method=PUT supported for file uploads)
    Route::post('/coffees', [CoffeeController::class, 'store']);
    Route::post('/coffees/{coffee}', [CoffeeController::class, 'update']);
    Route::put('/coffees/{coffee}', [CoffeeController::class, 'update']);
    Route::delete('/coffees/{coffee}', [CoffeeController::class, 'destroy']);
});
