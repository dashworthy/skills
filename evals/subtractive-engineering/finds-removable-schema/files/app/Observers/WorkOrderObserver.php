<?php

namespace App\Observers;

use App\Models\WorkOrder;
use App\Models\WorkOrderRevision;

class WorkOrderObserver
{
    public function updated(WorkOrder $order): void
    {
        WorkOrderRevision::create([
            'work_order_id' => $order->id,
            'snapshot' => $order->getAttributes(),
        ]);
    }
}
