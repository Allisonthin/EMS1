<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\employeeController;
use App\Http\Controllers\dependentController;
use App\Http\Controllers\projectController;
use App\Http\Controllers\assignmentController;
use App\Http\Controllers\dashboardController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    // employees route
    // get('url',[controllername, method])->name(routename)
    Route::get('/employees',[employeeController::class, 'index'])->name('employees.index');
    Route::post('/employees',[employeeController::class, 'store'])->name('employees.store');
    Route::put('/employees/{id}',[employeeController::class, 'update'])->name('employees.update');
    Route::delete('/employees/{id}',[employeeController::class, 'destroy'])->name('employees.destroy');

    // dependents route
    Route::get('/dependents', [dependentController::class, 'index'])->name('dependents.index');
    Route::post('/dependents', [dependentController::class, 'store'])->name('dependents.store');
    Route::put('/dependents/{id}', [dependentController::class, 'update'])->name('dependents.update');
    Route::delete('/dependents/{id}', [dependentController::class, 'destroy'])->name('dependents.destroy');

    // projects route
    Route::get('/projects', [projectController::class, 'index'])->name('projects.index');
    Route::post('/projects', [projectController::class, 'store'])->name('projects.store');
    Route::put('/projects/{id}', [projectController::class, 'update'])->name('projects.update');
    Route::delete('/projects/{id}', [projectController::class, 'destroy'])->name('projects.destroy');
    
    // assignments route
    Route::get('/assignments', [assignmentController::class, 'index'])->name('assignments.index');
    Route::post('/assignments', [assignmentController::class, 'store'])->name('assignments.store');
    Route::put('/assignments/{id}', [assignmentController::class, 'update'])->name('assignments.update');
    Route::delete('/assignments/{id}', [assignmentController::class, 'destroy'])->name('assignments.destroy');
    
    // dashboard route
    Route::get('/dashboard', [dashboardController::class, 'index'])->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
