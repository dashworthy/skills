<?php

use App\Http\Controllers\WorkOrderController;
use Illuminate\Support\Facades\Route;

Route::get('/', [WorkOrderController::class, 'index'])->name('work-orders.index');
Route::post('/work-orders', [WorkOrderController::class, 'store'])->name('work-orders.store');
Route::post('/work-orders/{id}/complete', [WorkOrderController::class, 'complete'])->name('work-orders.complete');
