<?php

namespace App\Http\Middleware;

use App\Models\Shop;
use Closure;
use Illuminate\Http\Request;

class SetCurrentShop
{
    public function handle(Request $request, Closure $next)
    {
        $shop = Shop::findOrFail($request->session()->get('shop_id', config('shop.default_id')));

        app()->instance('currentShop', $shop);

        return $next($request);
    }
}
