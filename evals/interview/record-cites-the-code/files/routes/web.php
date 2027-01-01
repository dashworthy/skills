<?php

use App\Http\Controllers\SubscriptionController;
use Illuminate\Support\Facades\Route;

Route::put('/subscriptions/{subscription}', [SubscriptionController::class, 'update']);
Route::post('/subscriptions/{subscription}/cancel', [SubscriptionController::class, 'cancel']);
