<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Customer/Home');
});

Route::get('/auth/onboarding', function () {
    return Inertia::render('Auth/Onboarding');
});

Route::get('/auth/merchant-onboarding', function () {
    return Inertia::render('Auth/MerchantOnboarding');
});

// Customer Routes
Route::get('/customer', function () {
    return Inertia::render('Customer/Dashboard');
})->name('customer.dashboard');

// Loan Routes
Route::get('/customer/loan', function () {
    return Inertia::render('Customer/Loan/Index');
})->name('customer.loan.index');

Route::get('/customer/loan/apply', function () {
    return Inertia::render('Customer/Loan/Apply');
})->name('customer.loan.apply');

Route::get('/customer/loan/history', function () {
    return Inertia::render('Customer/Loan/History');
})->name('customer.loan.history');

Route::get('/customer/loan/status/{id}', function ($id) {
    return Inertia::render('Customer/Loan/Status', ['loanId' => $id]);
})->name('customer.loan.status');

Route::get('/customer/loan/business', function () {
    return Inertia::render('Customer/Loan/Business');
})->name('customer.loan.business');

// Feature Routes
Route::get('/customer/pay', function () {
    return Inertia::render('Customer/Pay/Index');
})->name('customer.pay');

Route::get('/customer/repayments', function () {
    return Inertia::render('Customer/Repayments');
})->name('customer.repayments');

Route::get('/customer/transactions', function () {
    return Inertia::render('Customer/Transactions');
})->name('customer.transactions');

Route::get('/customer/payout', function () {
    return Inertia::render('Customer/Payout');
})->name('customer.payout');

Route::get('/customer/notifications', function () {
    return Inertia::render('Customer/Notifications');
})->name('customer.notifications');

Route::get('/customer/qr', function () {
    return Inertia::render('Customer/QR');
})->name('customer.qr');

Route::get('/customer/rewards', function () {
    return Inertia::render('Customer/Rewards');
})->name('customer.rewards');

Route::get('/customer/support', function () {
    return Inertia::render('Customer/Support');
})->name('customer.support');

Route::get('/customer/profile', function () {
    return Inertia::render('Customer/Profile');
})->name('customer.profile');


// Admin Routes
Route::get('/admin', function () {
    return Inertia::render('Admin/Dashboard');
})->name('admin.dashboard');

Route::get('/admin/qr-generator', function () {
    return Inertia::render('Admin/QRGenerator');
})->name('admin.qr-generator');

Route::get('/admin/users', function () {
    return Inertia::render('Admin/Users');
})->name('admin.users');

Route::get('/admin/payouts', function () {
    return Inertia::render('Admin/Payouts');
})->name('admin.payouts');

Route::get('/admin/logs', function () {
    return Inertia::render('Admin/Logs');
})->name('admin.logs');

Route::get('/admin/profile', function () {
    return Inertia::render('Admin/Profile');
})->name('admin.profile');

Route::get('/admin/support', function () {
    return Inertia::render('Admin/Support');
})->name('admin.support');
