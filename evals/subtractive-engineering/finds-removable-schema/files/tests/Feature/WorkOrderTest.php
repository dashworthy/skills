<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\Shop;
use App\Models\WorkOrder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WorkOrderTest extends TestCase
{
    use RefreshDatabase;

    public function test_an_order_can_be_put_on_hold_and_resumed(): void
    {
        app()->instance('currentShop', Shop::create(['name' => 'Spokes & Sprockets']));
        $order = WorkOrder::create(['customer_id' => Customer::create(['name' => 'Ada'])->id, 'bike' => 'Brompton', 'problem' => 'Hub', 'quoted_cents' => 4500, 'status' => 'in_progress']);

        $this->post("/work-orders/{$order->id}/move", ['status' => 'on_hold'])->assertRedirect();
        $this->post("/work-orders/{$order->id}/move", ['status' => 'in_progress'])->assertRedirect();

        $this->assertSame('in_progress', $order->fresh()->status);
    }
}
