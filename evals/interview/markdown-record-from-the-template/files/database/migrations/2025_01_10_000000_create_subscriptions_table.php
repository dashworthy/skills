<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained();
            $table->unsignedInteger('interval_days');
            $table->date('next_invoice_on');
            $table->decimal('monthly_price', 8, 2);
            $table->string('status')->default('active'); // active | cancelled
            $table->timestamps();
        });

        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subscription_id')->constrained()->cascadeOnDelete();
            $table->date('due_on');
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();
        });
    }
};
