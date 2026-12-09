<?php

namespace App\Http\Controllers;

use App\Models\Subscription;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    public function update(Request $request, Subscription $subscription)
    {
        $data = $request->validate([
            'interval_days' => ['required', 'integer', 'min:1'],
            'next_invoice_on' => ['required', 'date'],
        ]);

        $subscription->update($data);

        return back();
    }

    public function cancel(Subscription $subscription)
    {
        $subscription->update(['status' => 'cancelled']);
        $subscription->invoices()->where('due_on', '>', now())->delete();

        return back();
    }
}
