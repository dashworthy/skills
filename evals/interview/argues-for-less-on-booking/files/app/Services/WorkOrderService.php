<?php

namespace App\Services;

use App\Models\WorkOrder;
use Illuminate\Support\Collection;

class WorkOrderService
{
    public function all(?string $status = null): Collection
    {
        $query = WorkOrder::query()->latest();

        if ($status) {
            $query->where('status', $status);
        }

        return $query->get();
    }

    public function create(array $data): WorkOrder
    {
        return WorkOrder::create($data);
    }

    public function find(int $id): WorkOrder
    {
        return WorkOrder::findOrFail($id);
    }
}
