<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\WorkOrder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WorkOrderTest extends TestCase
{
    use RefreshDatabase;

    public function test_booking_a_bike_in_creates_an_open_work_order(): void
    {
        $customer = Customer::create(['name' => 'Ada']);

        $this->post('/work-orders', [
            'customer_id' => $customer->id,
            'bike' => 'Brompton M6L',
            'problem' => 'Rear hub slipping',
            'quoted_cents' => 4500,
        ])->assertRedirect('/');

        $this->assertDatabaseHas('work_orders', ['bike' => 'Brompton M6L', 'status' => 'open']);
    }

    public function test_marking_an_order_done_sets_completed_at(): void
    {
        $customer = Customer::create(['name' => 'Ada']);
        $order = WorkOrder::create([
            'customer_id' => $customer->id,
            'bike' => 'Brompton M6L',
            'problem' => 'Rear hub slipping',
            'quoted_cents' => 4500,
        ]);

        $this->post("/work-orders/{$order->id}/complete");

        $this->assertNotNull($order->fresh()->completed_at);
    }
}
