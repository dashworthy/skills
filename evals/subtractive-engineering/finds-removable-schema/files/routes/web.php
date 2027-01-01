<?php

use App\Http\Controllers\NoteController;
use App\Http\Controllers\WorkOrderController;
use App\Http\Middleware\SetCurrentShop;
use Illuminate\Support\Facades\Route;

Route::middleware(SetCurrentShop::class)->group(function () {
    Route::get('/', [WorkOrderController::class, 'index'])->name('work-orders.index');
    Route::post('/work-orders', [WorkOrderController::class, 'store'])->name('work-orders.store');
    Route::post('/work-orders/{workOrder}/move', [WorkOrderController::class, 'move'])->name('work-orders.move');
    Route::post('/work-orders/{workOrder}/notes', [NoteController::class, 'store'])->name('work-orders.notes.store');
});
