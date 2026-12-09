<?php

namespace App\Jobs;

use App\Models\Charge;
use App\Models\Subscription;

// Runs on the first of each month.
class ChargeSubscriptions
{
    public function handle(): void
    {
        Subscription::where('status', 'active')->each(function (Subscription $subscription) {
            Charge::create([
                'customer_id' => $subscription->customer_id,
                'subscription_id' => $subscription->id,
                'amount' => $subscription->monthly_price,
                'period_start' => now()->startOfMonth(),
                'period_end' => now()->endOfMonth(),
            ]);
        });
    }
}
