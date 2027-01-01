<?php

namespace App\Jobs;

use App\Models\Invoice;
use App\Models\Subscription;

// Runs nightly from the scheduler.
class DraftInvoices
{
    public function handle(): void
    {
        Subscription::where('status', 'active')
            ->whereDate('next_invoice_on', '<=', now()->addDays(7))
            ->each(function (Subscription $subscription) {
                Invoice::create([
                    'subscription_id' => $subscription->id,
                    'due_on' => $subscription->next_invoice_on,
                ]);

                $subscription->update([
                    'next_invoice_on' => $subscription->next_invoice_on->addDays($subscription->interval_days),
                ]);
            });
    }
}
