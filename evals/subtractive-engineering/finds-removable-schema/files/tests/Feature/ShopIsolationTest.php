<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\Shop;
use App\Models\WorkOrder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShopIsolationTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_shop_never_sees_another_shops_work_orders(): void
    {
        $north = Shop::create(['name' => 'North']);
        $south = Shop::create(['name' => 'South']);

        app()->instance('currentShop', $south);
        $customer = Customer::create(['name' => 'Ada']);
        WorkOrder::create(['customer_id' => $customer->id, 'bike' => 'Brompton', 'problem' => 'Hub', 'quoted_cents' => 4500, 'currency' => 'USD']);

        app()->instance('currentShop', $north);
        $this->assertSame(0, WorkOrder::count());
    }

    public function test_prices_show_in_the_shops_currency(): void
    {
        $this->assertSame('£45.00', \App\Support\Money::format(4500, 'GBP'));
        $this->assertSame('45,00 €', \App\Support\Money::format(4500, 'EUR'));
    }
}
