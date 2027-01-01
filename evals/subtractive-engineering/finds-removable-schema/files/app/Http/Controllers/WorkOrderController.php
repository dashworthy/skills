<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Models\WorkOrder;
use App\Support\Money;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class WorkOrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = DB::table('work_orders')
            ->join('customers', function ($join) {
                $join->on('customers.id', '=', 'work_orders.customer_id')
                    ->on('customers.shop_id', '=', 'work_orders.shop_id');
            })
            ->join('shops', 'shops.id', '=', 'work_orders.shop_id')
            ->leftJoin('notes', function ($join) {
                $join->on('notes.notable_id', '=', 'work_orders.id')
                    ->where('notes.notable_type', '=', WorkOrder::class);
            })
            ->where('work_orders.shop_id', app('currentShop')->id)
            ->when($request->query('status'), fn ($q, $status) => $q->where('work_orders.status', $status))
            ->groupBy('work_orders.id', 'customers.name', 'shops.name')
            ->orderByDesc('work_orders.created_at')
            ->select('work_orders.*', 'customers.name as customer_name', 'shops.name as shop_name', DB::raw('count(notes.id) as note_count'))
            ->get()
            ->map(fn ($order) => [
                'id' => $order->id,
                'customer' => $order->customer_name,
                'shop' => $order->shop_name,
                'bike' => $order->bike,
                'status' => $order->status,
                'quoted' => Money::format($order->quoted_cents, $order->currency),
                'notes' => $order->note_count,
            ]);

        $page = config('features.new_list_ui') ? 'WorkOrders/Index' : 'WorkOrders/LegacyIndex';

        return Inertia::render($page, [
            'orders' => $orders,
            'statuses' => WorkOrder::STATUSES,
            'status' => $request->query('status'),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'bike' => 'required|string|max:255',
            'problem' => 'required|string',
            'quoted_cents' => 'required|integer|min:0',
        ]);

        WorkOrder::create($data + [
            'status' => 'open',
            'currency' => Setting::get('currency', 'USD'),
        ]);

        return redirect()->route('work-orders.index');
    }

    public function move(Request $request, WorkOrder $workOrder)
    {
        $status = $request->validate(['status' => 'required|in:'.implode(',', WorkOrder::STATUSES)])['status'];

        abort_unless($workOrder->canMoveTo($status), 422);

        $workOrder->update([
            'status' => $status,
            'completed_at' => $status === 'done' ? now() : null,
        ]);

        return back();
    }
}
