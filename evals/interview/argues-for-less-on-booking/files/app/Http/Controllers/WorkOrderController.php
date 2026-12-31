<?php

namespace App\Http\Controllers;

use App\Models\WorkOrder;
use App\Services\WorkOrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WorkOrderController extends Controller
{
    public function __construct(private WorkOrderService $orders)
    {
    }

    public function index(Request $request)
    {
        $orders = $this->orders->all($request->query('status'));

        return Inertia::render('WorkOrders/Index', [
            'orders' => $orders->map(fn (WorkOrder $order) => [
                'id' => $order->id,
                'customer' => $order->customer->name,
                'bike' => $order->bike,
                'status' => $order->status,
                'quoted' => $order->quoted_cents / 100,
                'created_at' => $order->created_at->toIso8601String(),
            ]),
            'status' => $request->query('status'),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'bike' => 'required|string|max:255',
            'problem' => 'required|string',
            'quoted_cents' => 'required|integer|min:0',
        ]);

        $this->orders->create($request->all());

        return redirect()->route('work-orders.index');
    }

    public function complete(int $id)
    {
        $order = $this->orders->find($id);

        if ($order->status !== 'done') {
            if ($order->status === 'open' || $order->status === 'in_progress') {
                if ($order->completed_at === null) {
                    $order->status = 'done';
                    $order->completed_at = now();
                    $order->save();
                }
            }
        }

        return back();
    }
}
